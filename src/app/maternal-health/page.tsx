"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/context";
import { DueDateCalculator } from "@/components/tools/DueDateCalculator";
import { Baby, Heart, ShieldAlert, CheckCircle2, ArrowRight } from "lucide-react";

export default function MaternalHealthPage() {
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-pink-900 via-rose-900 to-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-xl space-y-4">
        <span className="bg-pink-500/20 text-pink-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-pink-500/30">
          Maternal & Child Health Knowledge Hub
        </span>
        <h1 className="text-3xl md:text-5xl font-black">
          {t("navMaternalChild")} Center
        </h1>
        <p className="text-xs md:text-sm text-pink-100/90 max-w-2xl leading-relaxed">
          Comprehensive medical education covering pregnancy care, danger signs in pregnancy (Preeclampsia), antenatal care (ANC) schedules, newborn care, infant immunization, and breastfeeding.
        </p>
      </div>

      {/* Due Date Calculator Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6">
          <DueDateCalculator />
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 space-y-4 shadow-sm">
            <h3 className="font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-rose-600" />
              Pregnancy Danger Signs (Seek Immediate Medical Care)
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              If a pregnant woman experiences any of the following, visit a health center or call 907 immediately:
            </p>
            <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
              <li className="flex items-center gap-2">⚠️ Severe, persistent headache or blurred vision (Preeclampsia risk)</li>
              <li className="flex items-center gap-2">⚠️ Sudden swelling of hands, face, or ankles</li>
              <li className="flex items-center gap-2">⚠️ Vaginal bleeding during pregnancy or postpartum</li>
              <li className="flex items-center gap-2">⚠️ High fever with severe abdominal cramps</li>
              <li className="flex items-center gap-2">⚠️ Reduced or stopped baby movements in 3rd trimester</li>
            </ul>
            <div className="pt-2">
              <Link
                href="/diseases/preeclampsia-maternal"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-pink-600 hover:text-pink-700"
              >
                <span>Read Full Preeclampsia Guide</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
