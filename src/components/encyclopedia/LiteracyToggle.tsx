"use client";

import React from "react";
import { useLanguage } from "@/lib/i18n/context";
import { Sparkles, BookOpen } from "lucide-react";

interface LiteracyToggleProps {
  mode: 'simple' | 'detailed';
  onToggle: (mode: 'simple' | 'detailed') => void;
}

export function LiteracyToggle({ mode, onToggle }: LiteracyToggleProps) {
  const { t } = useLanguage();

  return (
    <div className="inline-flex items-center bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
      <button
        onClick={() => onToggle('simple')}
        className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all duration-200 ${
          mode === 'simple'
            ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20 scale-[1.02]"
            : "text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-700/60"
        }`}
      >
        <Sparkles className="w-4 h-4 text-emerald-300" />
        <span>{t("modeSimple")}</span>
      </button>

      <button
        onClick={() => onToggle('detailed')}
        className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all duration-200 ${
          mode === 'detailed'
            ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-md scale-[1.02]"
            : "text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-700/60"
        }`}
      >
        <BookOpen className="w-4 h-4 text-teal-400" />
        <span>{t("modeDetailed")}</span>
      </button>
    </div>
  );
}
