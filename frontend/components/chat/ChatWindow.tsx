"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { MessageBubble } from "./MessageBubble";
import { TypingIndicator } from "./TypingIndicator";
import { SuggestedQuestions } from "./SuggestedQuestions";
import { InputBar } from "./InputBar";
import type { Message, Source } from "@/lib/api";
import { streamChat, generateId } from "@/lib/api";
import { RotateCcw, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import Image from "next/image";
import { motion } from "framer-motion";

const STORAGE_KEY = "bvtm_chat_history";

const WELCOME_MSG: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Xin chào! Tôi là trợ lý AI của **Bệnh viện Tim mạch An Giang**. 👋\n\nTôi có thể giúp bạn tìm hiểu về:\n- Quy trình khám bệnh & thủ tục nhập viện\n- Thông tin BHYT & chuyển tuyến\n- Giờ làm việc, chi phí khám\n- Kiến thức sức khỏe tim mạch\n\nBạn cần hỗ trợ gì hôm nay?",
  timestamp: new Date(),
};

export function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([WELCOME_MSG]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const { theme, setTheme } = useTheme();

  // Load history from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Message[];
        const withDates = parsed.map((m) => ({ ...m, timestamp: new Date(m.timestamp) }));
        setMessages([WELCOME_MSG, ...withDates.filter((m) => m.id !== "welcome")]);
      }
    } catch {}
  }, []);

  // Save history (exclude welcome msg)
  useEffect(() => {
    const toSave = messages.filter((m) => m.id !== "welcome");
    if (toSave.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    }
  }, [messages]);

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = useCallback(async (text: string) => {
    const query = text.trim();
    if (!query || loading) return;

    const userMsg: Message = {
      id: generateId(),
      role: "user",
      content: query,
      timestamp: new Date(),
    };

    const history = messages
      .filter((m) => m.id !== "welcome")
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    const botId = generateId();
    setMessages((prev) => [
      ...prev,
      { id: botId, role: "assistant", content: "", timestamp: new Date() },
    ]);

    try {
      let sources: Source[] = [];
      for await (const event of streamChat(query, history)) {
        if (event.type === "token") {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === botId ? { ...m, content: m.content + event.token } : m
            )
          );
        } else if (event.type === "done") {
          sources = event.sources;
        }
      }
      // Attach sources
      setMessages((prev) =>
        prev.map((m) => (m.id === botId ? { ...m, sources } : m))
      );
    } catch (err) {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === botId
            ? { ...m, content: "⚠️ Đã xảy ra lỗi kết nối. Vui lòng thử lại." }
            : m
        )
      );
    } finally {
      setLoading(false);
    }
  }, [loading, messages]);

  const newChat = () => {
    setMessages([WELCOME_MSG]);
    setInput("");
    localStorage.removeItem(STORAGE_KEY);
  };

  const showSuggestions = messages.length === 1;

  return (
    <div className="flex flex-col h-screen bg-[var(--bg-secondary)]">
      {/* Header */}
      <header className="glass border-b border-[var(--border)] px-4 py-3 flex items-center justify-between flex-shrink-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white dark:bg-slate-800 shadow flex items-center justify-center overflow-hidden">
            <Image
              src="/logo.png"
              alt="Logo BVTM An Giang"
              width={36}
              height={36}
              className="object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
          <div>
            <h1 className="text-sm font-bold text-slate-800 dark:text-slate-100 leading-tight">
              Bệnh viện Tim mạch An Giang
            </h1>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <p className="text-xs text-slate-500 dark:text-slate-400">Trợ lý AI · Trực tuyến</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={newChat}
            className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 px-3 py-1.5 rounded-xl hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all"
            title="Cuộc trò chuyện mới"
          >
            <RotateCcw size={13} />
            <span className="hidden sm:inline">Mới</span>
          </button>

          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            title="Chuyển giao diện"
          >
            {theme === "dark" ? (
              <Sun size={15} className="text-slate-400" />
            ) : (
              <Moon size={15} className="text-slate-500" />
            )}
          </button>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        <div className="max-w-2xl mx-auto space-y-4">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
          </AnimatePresence>

          {loading && <TypingIndicator />}

          {/* Suggested questions (only when no conversation) */}
          {showSuggestions && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-6"
            >
              <SuggestedQuestions onSelect={(text) => sendMessage(text)} />
            </motion.div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      {/* Input */}
      <div className="flex-shrink-0 px-4 pb-4 pt-2">
        <div className="max-w-2xl mx-auto">
          <InputBar
            value={input}
            onChange={setInput}
            onSend={() => sendMessage(input)}
            loading={loading}
          />
          <p className="text-center text-xs text-slate-400 dark:text-slate-600 mt-2">
            Chatbot chỉ cung cấp thông tin tham khảo, không thay thế tư vấn y tế chuyên nghiệp.
          </p>
        </div>
      </div>
    </div>
  );
}
