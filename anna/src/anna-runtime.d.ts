declare module "/static/anna-apps/_sdk/latest/index.js" {
  export interface AnnaRuntime {
    appId: string;
    app: { id: number; slug?: string; name?: string } | null;
    viewMeta: { name: string; title: string };
    runtimeState: Record<string, unknown>;
    entryPayload: unknown;
    theme?: "light" | "dark";
    storage: {
      get(args: { key: string }): Promise<{ value?: unknown }>;
      set(args: { key: string; value: unknown }): Promise<unknown>;
    };
    llm: {
      complete(args: {
        messages: Array<{ role: "user" | "assistant" | "system"; content: { type: "text"; text: string } }>;
        maxTokens?: number;
      }): Promise<{
        content: { type: "text"; text: string };
        stopReason: string;
        model: string;
        usage: { totalTokens: number };
      }>;
    };
    window: {
      set_title(args: { title: string }): Promise<unknown>;
      report_error(args: { message: string; stack?: string }): Promise<unknown>;
    };
    onThemeChange?(handler: (event: { theme: "light" | "dark" }) => void): () => void;
  }

  export const AnnaAppRuntime: {
    connect(): Promise<AnnaRuntime>;
  };
}
