export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: Source[];
  timestamp: Date;
}

export interface Source {
  name: string;
  file: string;
  page?: number;
  score?: number;
}

export async function* streamChat(
  message: string,
  history: Pick<Message, "role" | "content">[]
): AsyncGenerator<{ type: "token"; token: string } | { type: "done"; sources: Source[] }> {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, history }),
  });

  if (!response.ok) throw new Error("Chat API error");

  const reader = response.body!.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";

    for (const line of lines) {
      if (line.startsWith("event: token")) continue;
      if (line.startsWith("event: done")) continue;
      if (!line.startsWith("data: ")) continue;

      const raw = line.slice(6).trim();
      if (!raw) continue;

      try {
        const parsed = JSON.parse(raw);
        if ("token" in parsed) {
          yield { type: "token", token: parsed.token };
        } else if ("sources" in parsed) {
          yield { type: "done", sources: parsed.sources ?? [] };
        }
      } catch {
        // skip malformed lines
      }
    }
  }
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 11);
}
