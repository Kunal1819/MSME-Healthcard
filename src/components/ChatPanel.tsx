import { useState } from "react";
import { MessageCircle, Send, ChevronDown, ChevronUp } from "lucide-react";
import type { Assessment } from "../lib/types";
import { answerCopilotQuestion, COPILOT_STARTERS } from "../lib/copilot";

interface Msg {
  role: "user" | "assistant";
  text: string;
}

export function ChatPanel({ a }: { a: Assessment }) {
  const [open, setOpen] = useState(true);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");

  const send = (text: string) => {
    if (!text.trim()) return;
    const reply = answerCopilotQuestion(text, a);
    setMessages((m) => [...m, { role: "user", text }, { role: "assistant", text: reply }]);
    setInput("");
  };

  return (
    <div className="border border-border rounded-xl bg-white overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-5 py-4"
      >
        <span className="flex items-center gap-2 font-display font-semibold text-[15px]">
          <MessageCircle size={16} className="text-accent" />
          AI Credit Copilot
        </span>
        {open ? <ChevronUp size={16} className="text-muted" /> : <ChevronDown size={16} className="text-muted" />}
      </button>

      {open && (
        <div className="px-5 pb-5">
          <div className="flex flex-wrap gap-2 mb-3">
            {COPILOT_STARTERS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="text-xs px-2.5 py-1.5 rounded-full border border-border hover:bg-muted-bg transition-colors"
              >
                {s}
              </button>
            ))}
          </div>

          {messages.length > 0 && (
            <div className="space-y-2 mb-3 max-h-64 overflow-auto pr-1">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={
                    "text-sm px-3 py-2 rounded-lg max-w-[90%] " +
                    (m.role === "user"
                      ? "bg-accent text-white ml-auto"
                      : "bg-muted-bg text-ink")
                  }
                >
                  {m.text}
                </div>
              ))}
            </div>
          )}

          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send(input)}
              placeholder="Ask about this MSME's assessment…"
              className="flex-1 text-sm border border-border rounded-lg px-3 py-2 outline-none focus:border-accent"
            />
            <button
              onClick={() => send(input)}
              className="px-3 py-2 rounded-lg bg-accent text-white hover:bg-accent-dark transition-colors"
            >
              <Send size={15} />
            </button>
          </div>
          <p className="text-[10px] text-muted mt-2">
            Grounded in this assessment's data — re-derives its answer from the current score, not a live model call.
          </p>
        </div>
      )}
    </div>
  );
}
