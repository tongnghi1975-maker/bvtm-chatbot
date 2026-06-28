"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Copy, Check, FileText } from "lucide-react";
import { motion } from "framer-motion";
import type { Message } from "@/lib/api";
import { formatTime } from "@/lib/utils";

interface Props {
  message: Message;
}

export function MessageBubble({ message }: Props) {
  const [copied, setCopied] = useState(false);

  const copyText = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (message.role === "user") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-end justify-end gap-2"
      >
        <div className="flex flex-col items-end gap-1">
          <div className="chat-bubble-user">
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
          </div>
          <span className="text-xs text-slate-400 pr-1">{formatTime(message.timestamp)}</span>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-start gap-3 group"
    >
      {/* Bot avatar */}
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow mt-0.5">
        AI
      </div>

      <div className="flex flex-col gap-1 min-w-0 flex-1">
        <div className="chat-bubble-bot relative">
          {/* Copy button */}
          <button
            onClick={copyText}
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"
            title="Sao chép"
          >
            {copied ? (
              <Check size={14} className="text-green-500" />
            ) : (
              <Copy size={14} className="text-slate-400" />
            )}
          </button>

          <div className="prose-chat pr-8">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.content}
            </ReactMarkdown>
          </div>
        </div>

        {/* Sources */}
        {message.sources && message.sources.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-1">
            {message.sources.map((src, i) => (
              <div
                key={i}
                className="flex items-center gap-1 text-xs bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border border-primary-200 dark:border-primary-800 rounded-full px-2.5 py-0.5"
              >
                <FileText size={10} />
                <span>{src.name}</span>
                {src.page ? <span className="text-primary-400">tr.{src.page}</span> : null}
              </div>
            ))}
          </div>
        )}

        <span className="text-xs text-slate-400 pl-1">{formatTime(message.timestamp)}</span>
      </div>
    </motion.div>
  );
}
