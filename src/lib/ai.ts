/* ==================== Chrome's built-in AI ====================
   Options and the copy for each setup state, ported verbatim.
   LanguageModelOptions comes from the ambient declarations in
   src/types/language-model.d.ts. */

export const AI_OPTIONS: LanguageModelOptions = {
  expectedInputs: [{ type: "text", languages: ["en"] }],
  expectedOutputs: [{ type: "text", languages: ["en"] }],
};

export type AiState =
  | "checking"
  | "noBrowser"
  | "noDevice"
  | "setup"
  | "downloading"
  | "failed"
  | "ready";

export const AI_STATES: Record<
  "noBrowser" | "noDevice" | "setup" | "downloading" | "failed",
  { title: string; text: string; button?: string }
> = {
  noBrowser: {
    title: "AI chat needs Chrome on a computer",
    text: "This browser can't run it. Quick answers work everywhere.",
    button: "Show quick answers",
  },
  noDevice: {
    title: "This device can't run the AI",
    text: "It needs a newer computer with plenty of memory and free storage. Quick answers work everywhere.",
    button: "Show quick answers",
  },
  setup: {
    title: "Chat with an AI about David's work",
    text: "Chrome needs to download its AI first. It only happens once, but the file is large and can take a while.",
    button: "Download the AI",
  },
  downloading: {
    title: "Downloading the AI",
    text: "Keep this page open. You can use quick answers while you wait.",
  },
  failed: {
    title: "The AI couldn't start",
    text: "Check your connection and that you have at least 22 GB of free storage, then try again.",
    button: "Try again",
  },
};
