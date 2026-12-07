"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { detectUserAmazonRegion } from "@/lib/amazon";

const CHAT_ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/raisedbedfill-chat";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export default function RaisedBedFillChatWidget() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("anon");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! Ask me how much soil your raised bed needs, whether bagged or bulk delivery is cheaper, or which drip kit or bed fits your yard.",
    },
  ]);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const storedVisitor = localStorage.getItem("rbf_visitor_id");
      if (storedVisitor) {
        setVisitorId(storedVisitor);
      } else {
        const id = `rbf_${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("rbf_visitor_id", id);
        setVisitorId(id);
      }
      const storedSession = sessionStorage.getItem("rbf_session_id");
      if (storedSession) setSessionId(storedSession);
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: trimmed }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "chat",
          message: trimmed,
          session_id: sessionId,
          visitor_id: visitorId,
          page_url: typeof window !== "undefined" ? window.location.href : null,
          region: detectUserAmazonRegion(),
        }),
      });
      const data = await res.json();
      if (data.session_id) {
        setSessionId(data.session_id);
        try {
          sessionStorage.setItem("rbf_session_id", data.session_id);
        } catch {
          // Ignore
        }
      }
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply || data.error || "Sorry, I could not process that request right now.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Connection issue reaching the garden advisor. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 flex h-[460px] w-[340px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#dbe5dc] bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#112119] px-4 py-3.5 text-white">
            <div>
              <p className="font-display text-sm font-extrabold">RaisedBedFill.com Advisor</p>
              <p className="text-[11px] text-[#7cc643]">Soil &amp; Garden Gear Assistant</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg p-1 text-white/75 hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-[#f7f5ef] p-4 text-sm">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto bg-[#1d6b42] text-white"
                    : "border border-[#dbe5dc] bg-white text-[#112119]"
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="max-w-[75%] rounded-2xl border border-[#dbe5dc] bg-white px-3.5 py-2.5 text-xs text-[#52635a]">
                Calculating &amp; typing...
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-[#dbe5dc] bg-white p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. Soil for two 4x8 beds 12 in deep?"
              className="flex-1 rounded-xl border border-[#dbe5dc] bg-[#f7f5ef] px-3 py-2 text-xs text-[#112119] outline-none focus:border-[#1d6b42]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#1d6b42] px-3.5 py-2 text-xs font-bold text-white disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open RaisedBedFill AI Garden Chat"
        className="flex items-center gap-2 rounded-full bg-[#112119] px-4 py-3 font-display text-xs font-extrabold text-white shadow-xl ring-2 ring-[#7cc643]/60 transition hover:bg-[#145232]"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[#7cc643]" />
        <span>{open ? "Close Chat" : "Ask Soil Advisor"}</span>
      </button>
    </div>
  );
}
