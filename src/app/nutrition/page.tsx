"use client";

import React from "react";
import { useLanguage } from "@/lib/i18n/context";
import { nutritionTopicsData } from "@/lib/data/mockData";
import { Apple, Sparkles, CheckCircle2, ShieldCheck, ArrowRight } from "lucide-react";

export default function NutritionPage() {
  const { t, language, getLocalized } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white rounded-3xl p-8 md:p-12 shadow-xl space-y-4">
        <span className="bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-emerald-500/30">
          Ethiopian Nutrition Center
        </span>
        <h1 className="text-3xl md:text-5xl font-black">
          {t("navNutrition")} & Healthy Eating
        </h1>
        <p className="text-xs md:text-sm text-emerald-100/90 max-w-2xl leading-relaxed">
          Evidence-based nutritional science tailored for Ethiopian diets. Explore the power of Teff, Injera, Lentils (Misir), Chickpeas (Shiro), Maternal diets, and child malnutrition prevention.
        </p>
      </div>

      {/* Local Ethiopian Superfoods Highlight Grid */}
      <div className="space-y-6">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-emerald-600" />
          Ethiopian Superfood Profiles
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {nutritionTopicsData.map((topic) => {
            const title = getLocalized(topic.title);
            const summary = getLocalized(topic.summary);
            const benefits = getLocalized(topic.benefits);
            const guidelines = getLocalized(topic.guidelines);

            return (
              <div
                key={topic.id}
                id={topic.slug}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-sm space-y-4 hover:shadow-xl transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold px-3 py-1 rounded-full">
                    Ethiopian Context
                  </span>
                  {topic.localFoods && (
                    <div className="flex gap-1 text-xs text-slate-500">
                      {topic.localFoods.map((food, idx) => (
                        <span key={idx} className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md font-semibold">
                          {food}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-snug">
                  {title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                  {summary}
                </p>

                <div className="space-y-2 pt-2 text-xs text-slate-700 dark:text-slate-300">
                  <div className="bg-emerald-50/80 dark:bg-emerald-950/40 p-4 rounded-2xl border border-emerald-200 dark:border-emerald-800 space-y-1">
                    <strong className="block text-emerald-900 dark:text-emerald-300 font-bold mb-1">Key Health Benefits:</strong>
                    <p className="leading-relaxed">{benefits}</p>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 space-y-1">
                    <strong className="block text-slate-900 dark:text-white font-bold mb-1">Dietary Guidelines:</strong>
                    <p className="leading-relaxed">{guidelines}</p>
                  </div>
                </div>

                {topic.mythsFacts.map((mf, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-xs space-y-1">
                    <span className="text-purple-900 dark:text-purple-300 font-bold">❌ Myth: {getLocalized(mf.myth)}</span>
                    <p className="text-slate-800 dark:text-slate-200 font-medium">✅ {getLocalized(mf.fact)}</p>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
