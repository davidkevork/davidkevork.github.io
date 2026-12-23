import { useCallback, useEffect, useRef, useState } from "react";
import type { FC } from "react";
import Assistant from "./Assistant";
import Town from "./Town";
import { QUICK, type QuickAnswer } from "../data/quickAnswers";
import { TOWN, type TownKey } from "../data/town";
import { useAiAssistant } from "../hooks/useAiAssistant";
import { useTown } from "../hooks/useTown";
import { placeFor } from "../lib/places";

/* The hero orchestrates the assistant and the town: quick answers and
   landmark presses both drive showAnswer (reply + coin visit), and AI
   questions highlight the building they're about. */
const Hero: FC = () => {
  const [activeTab, setActiveTab] = useState<"quick" | "ai">("quick");
  const [current, setCurrent] = useState<{ question: string; answer: string; selected: number | null }>(
    () => ({ question: QUICK[0].question, answer: QUICK[0].answer, selected: 0 }),
  );

  /* handleLandmark is needed by useTown before showAnswer exists, so it
     goes through a ref that's filled right after. */
  const showAnswerRef = useRef<
    (question: string, answer: string, landmark?: TownKey, selected?: number | null) => void
  >(() => {});

  const handleLandmark = useCallback((key: TownKey) => {
    setActiveTab("quick");
    showAnswerRef.current(TOWN[key].name, TOWN[key].text, key, null);
  }, []);

  const { containerRef, visit } = useTown(handleLandmark);

  const showAnswer = useCallback(
    (question: string, answer: string, landmark?: TownKey, selected: number | null = null) => {
      setCurrent({ question, answer, selected });
      if (landmark) visit(landmark);
    },
    [visit],
  );
  useEffect(() => {
    showAnswerRef.current = showAnswer;
  }, [showAnswer]);

  /* Land on the first quick answer with InDebted highlighted. */
  useEffect(() => {
    showAnswer(QUICK[0].question, QUICK[0].answer, QUICK[0].landmark, 0);
  }, [showAnswer]);

  const handleQuestionSelect = useCallback(
    (qa: QuickAnswer, index: number) => showAnswer(qa.question, qa.answer, qa.landmark, index),
    [showAnswer],
  );

  const handleAiAsk = useCallback((text: string) => visit(placeFor(text)), [visit]);
  const ai = useAiAssistant(handleAiAsk);

  return (
    <section className="hero" id="overview">
      <div className="inner">
        <div className="intro">
          <h1>David Kevork builds software that handles money.</h1>
          <p>
            Software engineer at InDebted in Melbourne, working with Go, TypeScript and AWS. Also
            the creator of TrackMyLang.
          </p>
        </div>
        <div className="stage">
          <Assistant
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            current={current}
            onQuestionSelect={handleQuestionSelect}
            ai={ai}
          />
          <Town containerRef={containerRef} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
