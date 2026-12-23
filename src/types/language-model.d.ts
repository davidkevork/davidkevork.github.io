// Ambient declarations for Chrome's built-in Prompt API (window.LanguageModel).
// Spec: https://developer.chrome.com/docs/ai/prompt-api

interface LanguageModelMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface LanguageModelDownloadProgressEvent extends Event {
  loaded: number;
}

interface LanguageModelMonitor {
  addEventListener(
    type: "downloadprogress",
    callback: (event: LanguageModelDownloadProgressEvent) => void,
  ): void;
}

interface LanguageModelSession {
  promptStreaming(input: string): AsyncIterable<string>;
  destroy(): void;
}

interface LanguageModelOptions {
  expectedInputs?: { type: "text"; languages: string[] }[];
  expectedOutputs?: { type: "text"; languages: string[] }[];
  initialPrompts?: LanguageModelMessage[];
  monitor?(monitor: LanguageModelMonitor): void;
}

interface Window {
  LanguageModel?: {
    availability(
      options?: LanguageModelOptions,
    ): Promise<"available" | "downloadable" | "downloading" | "unavailable">;
    create(options?: LanguageModelOptions): Promise<LanguageModelSession>;
  };
}
