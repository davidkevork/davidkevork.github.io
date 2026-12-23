import { useEffect, useRef, useState } from "react";
import type { FC, KeyboardEvent as ReactKeyboardEvent } from "react";
import { QUICK, type QuickAnswer } from "../data/quickAnswers";
import { AI_STATES } from "../lib/ai";
import { linkify } from "../lib/linkify";
import type { useAiAssistant } from "../hooks/useAiAssistant";

type AiController = ReturnType<typeof useAiAssistant>;

const EXAMPLES = [
  "Summarise his experience with payments",
  "Would he suit a Go backend role?",
  "What did he do at Fidel API?",
];

interface AssistantProps {
  activeTab: "quick" | "ai";
  onSelectTab: (tab: "quick" | "ai") => void;
  current: { question: string; answer: string; selected: number | null };
  onQuestionSelect: (answer: QuickAnswer, index: number) => void;
  ai: AiController;
}

const Assistant: FC<AssistantProps> = ({ activeTab, onSelectTab, current, onQuestionSelect, ai }) => {
  const { state, progress, percent, messages, busy, showExamples, ask, handleSetup, warmup } = ai;
  const quickTabRef = useRef<HTMLButtonElement>(null);
  const aiTabRef = useRef<HTMLButtonElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const [draft, setDraft] = useState("");

  /* Opening the AI tab warms the session, like the source's selectTab. */
  useEffect(() => {
    if (activeTab === "ai") warmup();
  }, [activeTab, warmup]);

  /* Keep the log pinned to the newest line. */
  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages]);

  const onTabKeyDown = (event: ReactKeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const next = activeTab === "quick" ? "ai" : "quick";
    onSelectTab(next);
    (next === "quick" ? quickTabRef : aiTabRef).current?.focus();
  };

  /* Copy for the setup card; hidden once ready. 'checking' mirrors the
     source's initial markup; 'downloading' swaps the title at 100%. */
  const setupCopy =
    state === "ready"
      ? null
      : state === "checking"
        ? { title: "Checking your browser", text: "This takes a moment." }
        : state === "downloading"
          ? {
              ...AI_STATES.downloading,
              title: progress >= 1 ? "Getting the AI ready" : AI_STATES.downloading.title,
            }
          : AI_STATES[state];

  const onSetupButton = () => {
    if (state === "noBrowser" || state === "noDevice") {
      onSelectTab("quick");
      quickTabRef.current?.focus();
      return;
    }
    handleSetup();
  };

  return (
    <div className="assistant slab">
      <div className="tabs" role="tablist" aria-label="Ways to ask about David" onKeyDown={onTabKeyDown}>
        <button
          ref={quickTabRef}
          type="button"
          role="tab"
          id="tab-quick"
          aria-controls="view-quick"
          aria-selected={activeTab === "quick"}
          tabIndex={activeTab === "quick" ? 0 : -1}
          onClick={() => onSelectTab("quick")}
        >
          Quick answers
        </button>
        <button
          ref={aiTabRef}
          type="button"
          role="tab"
          id="tab-ai"
          aria-controls="view-ai"
          aria-selected={activeTab === "ai"}
          tabIndex={activeTab === "ai" ? 0 : -1}
          onClick={() => onSelectTab("ai")}
        >
          AI chat <span>{percent}</span>
        </button>
      </div>

      <div
        className="pane"
        id="view-quick"
        role="tabpanel"
        aria-labelledby="tab-quick"
        hidden={activeTab !== "quick"}
      >
        <div className="reply" aria-live="polite">
          <h3>{current.question}</h3>
          <p>{linkify(current.answer)}</p>
        </div>
        <div className="questions">
          {QUICK.map((qa, index) => (
            <button
              key={qa.question}
              type="button"
              aria-current={current.selected === index || undefined}
              onClick={() => onQuestionSelect(qa, index)}
            >
              {qa.question}
            </button>
          ))}
        </div>
      </div>

      <div
        className="pane"
        id="view-ai"
        role="tabpanel"
        aria-labelledby="tab-ai"
        hidden={activeTab !== "ai"}
      >
        <div className="setup" aria-live="polite" hidden={state === "ready"}>
          {setupCopy && (
            <>
              <h3>{setupCopy.title}</h3>
              <p>{setupCopy.text}</p>
              <button
                type="button"
                className="button"
                hidden={!setupCopy.button}
                onClick={onSetupButton}
              >
                {setupCopy.button}
              </button>
              <progress
                max={1}
                aria-label="AI download"
                hidden={state !== "downloading"}
                value={state === "downloading" && progress > 0 ? progress : undefined}
              />
              <p className="small">
                The AI is built into Chrome and has David's full resume. It runs on your device, so
                your questions stay with you. It's a small model and can get things wrong.
              </p>
            </>
          )}
        </div>
        <div className="chat" hidden={state !== "ready"}>
          <div
            className="log"
            ref={logRef}
            role="log"
            aria-label="Chat with the AI"
            tabIndex={0}
            aria-busy={busy || undefined}
          >
            {messages.map((message) => (
              <div key={message.id} className={message.role === "user" ? "message user" : "message"}>
                {message.linked ?? message.content}
              </div>
            ))}
          </div>
          <div className="examples" hidden={!showExamples}>
            {EXAMPLES.map((example) => (
              <button key={example} type="button" onClick={() => ask(example)}>
                {example}
              </button>
            ))}
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (busy) return;
              ask(draft);
              setDraft("");
            }}
          >
            <input
              value={draft}
              maxLength={500}
              autoComplete="off"
              placeholder="Ask about David's work"
              aria-label="Ask about David's work"
              onChange={(event) => setDraft(event.target.value)}
            />
            <button className="button" disabled={busy}>
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Assistant;
