"use client";

import { useRef, useEffect, KeyboardEvent } from "react";
import { Send, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
  disabled?: boolean;
  loading?: boolean;
}

export function InputBar({ value, onChange, onSend, disabled, loading }: Props) {
  const ref = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (ref.current) {
      ref.current.style.height = "auto";
      ref.current.style.height = Math.min(ref.current.scrollHeight, 160) + "px";
    }
  }, [value]);

  const handleKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!disabled && !loading && value.trim()) onSend();
    }
  };

  return (
    <div className="input-area rounded-3xl px-4 py-3 flex items-end gap-3 shadow-lg">
      <textarea
        ref={ref}
        rows={1}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKey}
        placeholder="Nhập câu hỏi của bạn... (Enter để gửi)"
        disabled={disabled || loading}
        className={cn(
          "flex-1 resize-none bg-transparent text-sm leading-relaxed",
          "text-slate-800 dark:text-slate-100 placeholder:text-slate-400",
          "outline-none min-h-[24px] max-h-[160px]",
          "disabled:opacity-50"
        )}
      />

      <button
        onClick={onSend}
        disabled={disabled || loading || !value.trim()}
        className={cn(
          "w-9 h-9 rounded-2xl flex items-center justify-center flex-shrink-0",
          "transition-all duration-200",
          value.trim() && !loading
            ? "bg-primary-600 hover:bg-primary-700 text-white shadow-md hover:shadow-lg scale-100 hover:scale-105"
            : "bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed"
        )}
        aria-label="Gửi tin nhắn"
      >
        {loading ? (
          <Loader2 size={16} className="animate-spin" />
        ) : (
          <Send size={16} />
        )}
      </button>
    </div>
  );
}
