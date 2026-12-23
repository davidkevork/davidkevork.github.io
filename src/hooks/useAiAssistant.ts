/* ==================== Chrome's built-in AI ====================
   State machine + session lifecycle + streaming chat, ported from the
   source's askAI/getSession/setAI wiring. StrictMode-safe: the greeting
   is a state initializer, the availability probe is cancellation-guarded,
   and sessions are only created on demand (setup button or AI tab). */

import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { linkify } from "../lib/linkify";
import { AI_OPTIONS, type AiState } from "../lib/ai";
import { PROFILE } from "../data/profile";

export interface ChatMessage {
  id: number;
  role: "user" | "assistant";
  content: string;
  linked?: ReactNode[];
}

const GREETING = "Hi! I've read David's resume. What would you like to know?";
const FAILED_REPLY =
  "The AI stopped before it could answer. Ask again, or switch to quick answers.";

let nextId = 0;

export function useAiAssistant(onAsk?: (text: string) => void) {
  const [state, setState] = useState<AiState>("checking");
  const [progress, setProgress] = useState(0);
  const [percent, setPercent] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    { id: nextId++, role: "assistant", content: GREETING },
  ]);
  const [busy, setBusy] = useState(false);
  const [showExamples, setShowExamples] = useState(true);

  /* Live mirror of state for callbacks the AI fires outside React's
     render cycle (the download monitor). */
  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const busyRef = useRef(false);
  const sessionRef = useRef<Promise<LanguageModelSession> | null>(null);

  /* Availability probe, run once on mount. */
  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!("LanguageModel" in self)) {
        if (!cancelled) setState("noBrowser");
        return;
      }
      try {
        const status = await window.LanguageModel!.availability(AI_OPTIONS);
        if (cancelled) return;
        setState(
          status === "available" ? "ready" : status === "unavailable" ? "noDevice" : "setup",
        );
      } catch (error) {
        console.error(error);
        if (!cancelled) setState("noDevice");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const getSession = useCallback((): Promise<LanguageModelSession> => {
    if (!sessionRef.current) {
      const languageModel = window.LanguageModel;
      if (!languageModel) throw new Error("LanguageModel unavailable");
      sessionRef.current = languageModel.create({
        ...AI_OPTIONS,
        initialPrompts: [{ role: "system", content: PROFILE }],
        monitor(monitor) {
          monitor.addEventListener("downloadprogress", (event) => {
            if (stateRef.current !== "downloading") return;
            setProgress(event.loaded);
            setPercent(Math.round(event.loaded * 100) + "%");
          });
        },
      });
      sessionRef.current.catch(() => {
        sessionRef.current = null;
      });
    }
    return sessionRef.current;
  }, []);

  /* Warm the session when the AI tab opens while already ready. */
  const warmup = useCallback(() => {
    if (stateRef.current === "ready") getSession().catch(() => {});
  }, [getSession]);

  const handleSetup = useCallback(async () => {
    if (stateRef.current === "noBrowser" || stateRef.current === "noDevice") return;
    setState("downloading");
    try {
      await getSession();
      setState("ready");
    } catch (error) {
      console.error(error);
      setState("failed");
    }
  }, [getSession]);

  const updateLast = (patch: (message: ChatMessage) => ChatMessage) =>
    setMessages((prev) => prev.map((m, i) => (i === prev.length - 1 ? patch(m) : m)));

  const ask = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || busyRef.current) return;
      busyRef.current = true;
      setBusy(true);
      setShowExamples(false);
      onAsk?.(trimmed);
      setMessages((prev) => [
        ...prev,
        { id: nextId++, role: "user", content: trimmed },
        { id: nextId++, role: "assistant", content: "Thinking..." },
      ]);
      try {
        const session = await getSession();
        let reply = "";
        for await (const chunk of session.promptStreaming(trimmed)) {
          reply += chunk;
          const streamed = reply.trimStart();
          updateLast((message) => ({ ...message, content: streamed }));
        }
        if (!reply.trim()) {
          /* A blank reply isn't a session failure: keep the conversation
             context, show the same fallback, let the next ask() retry. */
          updateLast((message) => ({ ...message, content: FAILED_REPLY }));
          return;
        }
        const final = reply.trim();
        updateLast((message) => ({ ...message, content: final, linked: linkify(final) }));
      } catch (error) {
        console.error(error);
        sessionRef.current?.then((session) => session.destroy()).catch(() => {});
        sessionRef.current = null;
        updateLast((message) => ({ ...message, content: FAILED_REPLY }));
      } finally {
        busyRef.current = false;
        setBusy(false);
      }
    },
    [getSession, onAsk],
  );

  return { state, progress, percent, messages, busy, showExamples, ask, handleSetup, warmup };
}
