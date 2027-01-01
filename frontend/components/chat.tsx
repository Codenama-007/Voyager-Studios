"use client";

import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/icons";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [streamingId, setStreamingId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const nextId = useRef(1);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, pending, error]);

  const send = async (value: string) => {
    const trimmed = value.trim();
    if (!trimmed || pending) return;

    const userId = nextId.current++;
    setMessages((current) => [...current, { id: userId, role: "user", content: trimmed }]);
    setInput("");
    setError("");
    setPending(true);
    inputRef.current?.focus();

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });

      if (!response.ok) {
        throw new Error(`Chat request failed with status ${response.status}`);
      }

      if (!response.body) {
        throw new Error("Missing chat response stream");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let replyId: number | null = null;
      let content = "";

      const append = (text: string) => {
        if (!text) return;
        let id = replyId;
        if (id === null) {
          const newId = nextId.current++;
          replyId = newId;
          id = newId;
          setStreamingId(newId);
          setMessages((current) => [
            ...current,
            { id: newId, role: "assistant", content: "" },
          ]);
        }
        content += text;
        const messageId = id;
        setMessages((current) =>
          current.map((message) =>
            message.id === messageId ? { ...message, content } : message,
          ),
        );
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        append(decoder.decode(value, { stream: true }));
      }
      append(decoder.decode());

      if (replyId === null) {
        throw new Error("Empty chat response");
      }
    } catch {
      setError("Could not reach Voyager. Please try again.");
    } finally {
      setStreamingId(null);
      setPending(false);
      inputRef.current?.focus();
    }
  };

  return (
    <section
      aria-label="Chat with Voyager"
      className="flex h-full min-h-0 flex-col overflow-hidden border border-hairline bg-paper/85 backdrop-blur-xl"
    >
      <header className="flex items-center justify-between gap-4 border-b border-hairline px-4 py-3 md:px-6">
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink text-paper">
            <LogoMark className="size-5" />
          </span>
          <div>
            <h2 className="text-body font-medium">Voyager guide</h2>
            <p className="text-meta text-muted">Quick answers about our work</p>
          </div>
        </div>
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-signal" />
      </header>

      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-busy={pending}
        aria-label="Conversation"
        className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 py-5 md:px-6"
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <p
              className={`max-w-[85%] whitespace-pre-line px-4 py-3 text-[15px] leading-[1.5] ${
                message.role === "user"
                  ? "rounded-[18px_18px_4px_18px] bg-ink text-paper"
                  : "rounded-[18px_18px_18px_4px] border border-hairline bg-paper"
              }`}
            >
              <span className="sr-only">
                {message.role === "user" ? "You: " : "Voyager guide: "}
              </span>
              {message.content}
            </p>
          </div>
        ))}

        {pending && streamingId === null ? (
          <div className="flex justify-start">
            <div
              role="status"
              className="text-meta text-muted flex items-center gap-2 rounded-[18px_18px_18px_4px] border border-hairline bg-paper px-4 py-3"
            >
              <LogoMark className="size-4 shrink-0 text-ink motion-safe:animate-spin" />
              <span>Response is being processed</span>
              <span aria-hidden="true" className="flex items-center gap-1">
                {[0, 150, 300].map((delay) => (
                  <span
                    key={delay}
                    className="size-1.5 rounded-full bg-current motion-safe:animate-bounce"
                    style={{ animationDelay: `${delay}ms` }}
                  />
                ))}
              </span>
            </div>
          </div>
        ) : null}

        {error ? (
          <p
            role="alert"
            className="text-meta text-muted self-start rounded-full border border-hairline px-4 py-2"
          >
            {error}
          </p>
        ) : null}
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          void send(input);
        }}
        className="flex items-end gap-2 border-t border-hairline px-4 py-4 md:px-6"
      >
        <label htmlFor="chat-message" className="sr-only">
          Message
        </label>
        <input
          ref={inputRef}
          id="chat-message"
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask about your project…"
          maxLength={600}
          autoComplete="off"
          className="h-12 min-w-0 flex-1 rounded-full border border-hairline bg-paper px-4 text-[16px] transition-colors placeholder:text-muted focus-visible:border-ink"
        />
        <button
          type="submit"
          disabled={!input.trim() || pending}
          className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-ink px-5 text-[15px] font-medium text-paper transition-colors duration-300 can-hover:hover:bg-signal disabled:pointer-events-none disabled:opacity-40"
        >
          Send
        </button>
      </form>
    </section>
  );
}
