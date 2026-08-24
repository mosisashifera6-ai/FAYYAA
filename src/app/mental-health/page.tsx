"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/context";
import { Brain, Heart, ShieldAlert, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";

export default function MentalHealthPage() {
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-xl space-y-4">
        <span className="bg-teal-500/20 text-teal-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-teal-500/30">
          Mental Wellbeing & Resilience Center
        </span>
        <h1 className="text-3xl md:text-5xl font-black">
          {t("navMentalHealth")} Center
        </h1>
        <p className="text-xs md:text-sm text-teal-100/90 max-w-2xl leading-relaxed">
          Understanding stress, depression, anxiety, burnout, sleep hygiene, emotional regulation, and destigmatizing mental healthcare across Ethiopian communities.
        </p>
      </div>

      {/* Mental Health Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 space-y-4 shadow-sm">
          <div className="w-10 h-10 rounded-2xl bg-teal-600 text-white flex items-center justify-center font-bold">
            <Brain className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Depression Awareness & Counseling</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Depression is a medical condition, not personal weakness or laziness. Professional counseling, therapy, and social support dramatically improve quality of life.
          </p>
          <div className="pt-2">
            <Link
              href="/diseases/depression"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-600 hover:text-teal-700"
            >
              <span>Read Depression Medical Guide</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 space-y-4 shadow-sm">
          <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Stress & Burnout Coping Strategies</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Practical strategies for university students, working professionals, and parents dealing with daily emotional stress, fatigue, and burnout.
          </p>
          <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 font-medium">
            <li className="flex items-center gap-2">✓ Practice 4-7-8 deep diaphragmatic breathing</li>
            <li className="flex items-center gap-2">✓ Maintain 7-8 hours of consistent nightly sleep</li>
            <li className="flex items-center gap-2">✓ Talk openly with trusted friends or community elders</li>
          </ul>
        </div>

      </div>

      {/* Safety Notice */}
      <div className="bg-rose-950/40 border border-rose-800 text-rose-100 rounded-3xl p-6 space-y-2">
        <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
          <ShieldAlert className="w-5 h-5" />
          <span>Need Immediate Mental Health Support?</span>
        </div>
        <p className="text-xs leading-relaxed">
          If you or someone you know is experiencing severe despair or thoughts of self-harm, please visit Amanuel Mental Hospital or call the National Emergency Helpline 907 immediately.
        </p>
      </div>

    </div>
  );
}
