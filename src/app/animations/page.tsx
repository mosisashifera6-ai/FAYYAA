"use client";

import React from "react";
import { useLanguage } from "@/lib/i18n/context";
import { healthAnimationsData } from "@/lib/data/mockData";
import { InteractiveAnimation } from "@/components/media/InteractiveAnimation";
import { Sparkles } from "lucide-react";

export default function AnimationsPage() {
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      <div className="bg-gradient-to-r from-teal-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-xl space-y-4">
        <span className="bg-teal-500/20 text-teal-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-teal-500/30">
          Interactive 2D Visual Learning Engine
        </span>
        <h1 className="text-3xl md:text-5xl font-black">
          {t("navAnimations")} Center
        </h1>
        <p className="text-xs md:text-sm text-teal-100/90 max-w-2xl leading-relaxed">
          Step-by-step visual animation breakdown of disease mechanisms (Malaria cycle, blood pressure stress, insulin regulation) with step controls and narration.
        </p>
      </div>

      <div className="space-y-12">
        {healthAnimationsData.map((anim) => (
          <InteractiveAnimation key={anim.id} animation={anim} />
        ))}
      </div>

    </div>
  );
}
