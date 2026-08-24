"use client";

import React from "react";
import { useLanguage } from "@/lib/i18n/context";
import { siteConfig } from "@/config/site";
import { LanguageCode } from "@/types";
import { Globe } from "lucide-react";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="inline-flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm">
      <div className="pl-2.5 pr-1 text-slate-500 flex items-center gap-1.5 text-xs font-medium">
        <Globe className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
      </div>
      <div className="flex items-center gap-0.5">
        {siteConfig.supportedLanguages.map((lang) => {
          const isActive = language === lang.code;
          return (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code as LanguageCode)}
              className={`px-3 py-1 text-xs font-semibold rounded-full transition-all duration-200 ${
                isActive
                  ? "bg-emerald-600 text-white shadow-md scale-105"
                  : "text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-200/60 dark:hover:bg-slate-700/60"
              }`}
              title={`Switch to ${lang.name}`}
            >
              {lang.nativeName}
            </button>
          );
        })}
      </div>
    </div>
  );
}
