"use client";

import React from "react";
import { useLanguage } from "@/lib/i18n/context";
import { BMICalculator } from "@/components/tools/BMICalculator";
import { DueDateCalculator } from "@/components/tools/DueDateCalculator";
import { DailyQuizWidget } from "@/components/tools/DailyQuizWidget";
import { Calculator, Sparkles } from "lucide-react";

export default function HealthToolsPage() {
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-xl space-y-4">
        <span className="bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-emerald-500/30">
          Interactive Calculators & Quizzes
        </span>
        <h1 className="text-3xl md:text-5xl font-black">
          {t("navHealthTools")} Center
        </h1>
        <p className="text-xs md:text-sm text-emerald-100/90 max-w-2xl leading-relaxed">
          Educational health calculators, pregnancy due-date estimators, and daily health literacy quizzes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <BMICalculator />
        <DueDateCalculator />
      </div>

      <div className="pt-4">
        <DailyQuizWidget />
      </div>

    </div>
  );
}
