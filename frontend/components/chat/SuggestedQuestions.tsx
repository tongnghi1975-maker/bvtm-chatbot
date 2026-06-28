"use client";

import { motion } from "framer-motion";
import {
  Stethoscope, CreditCard, Clock, DollarSign,
  Heart, Activity, IdCard, Map,
} from "lucide-react";

const SUGGESTIONS = [
  { icon: Stethoscope, text: "Quy trình khám bệnh như thế nào?" },
  { icon: CreditCard,  text: "Khám BHYT cần những giấy tờ gì?" },
  { icon: Clock,       text: "Giờ làm việc của bệnh viện?" },
  { icon: DollarSign,  text: "Chi phí khám bệnh là bao nhiêu?" },
  { icon: Heart,       text: "Tăng huyết áp có nguy hiểm không?" },
  { icon: Activity,    text: "Bệnh tim mạch có những loại nào?" },
  { icon: IdCard,      text: "Sử dụng VNeID khi khám bệnh?" },
  { icon: Map,         text: "Sơ đồ khoa khám bệnh" },
];

interface Props {
  onSelect: (text: string) => void;
}

export function SuggestedQuestions({ onSelect }: Props) {
  return (
    <div className="w-full">
      <p className="text-xs text-slate-400 dark:text-slate-500 mb-3 text-center font-medium uppercase tracking-wide">
        Câu hỏi thường gặp
      </p>
      <div className="grid grid-cols-2 gap-2">
        {SUGGESTIONS.map((s, i) => (
          <motion.button
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => onSelect(s.text)}
            className="flex items-center gap-2.5 text-left px-3 py-2.5 rounded-2xl
              bg-white dark:bg-slate-800
              border border-slate-200 dark:border-slate-700
              hover:border-primary-300 dark:hover:border-primary-600
              hover:bg-primary-50 dark:hover:bg-primary-900/20
              transition-all duration-200 group shadow-sm hover:shadow-md"
          >
            <div className="w-7 h-7 rounded-xl bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-200 dark:group-hover:bg-primary-800/50 transition-colors">
              <s.icon size={14} className="text-primary-600 dark:text-primary-400" />
            </div>
            <span className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-tight">
              {s.text}
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
