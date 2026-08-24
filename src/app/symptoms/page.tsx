"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/context";
import { symptomsData } from "@/lib/data/mockData";
import { Activity, ShieldAlert, ArrowRight, Search, Stethoscope } from "lucide-react";

export default function SymptomsPage() {
  const { t, language, getLocalized } = useLanguage();
  const [filterQuery, setFilterQuery] = useState("");

  const filteredSymptoms = symptomsData.filter((s) => {
    const name = getLocalized(s.name).toLowerCase();
    const desc = getLocalized(s.description).toLowerCase();
    return !filterQuery || name.includes(filterQuery.toLowerCase()) || desc.includes(filterQuery.toLowerCase());
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-900 via-emerald-900 to-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-xl space-y-4">
        <span className="bg-teal-500/20 text-teal-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-teal-500/30">
          Symptom Understanding Engine
        </span>
        <h1 className="text-3xl md:text-5xl font-black">
          {t("navSymptoms")} Explorer
        </h1>
        <p className="text-xs md:text-sm text-teal-100/90 max-w-2xl leading-relaxed">
          Learn about common body symptoms, understand potential associated conditions, identify emergency warning signs, and know when to seek professional healthcare.
        </p>
      </div>

      {/* Disclaimer Alert */}
      <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
        <span>Important Safety Rule: This symptom tool provides educational orientation only and does NOT diagnose diseases or provide definitive medical conclusions.</span>
      </div>

      {/* Search Input */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={filterQuery}
          onChange={(e) => setFilterQuery(e.target.value)}
          placeholder="Search symptoms (fever, cough, chest pain...)"
          className="w-full pl-9 pr-4 py-2.5 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl border border-slate-200 dark:border-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
        />
      </div>

      {/* Symptoms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSymptoms.map((symptom) => {
          const name = getLocalized(symptom.name);
          const desc = getLocalized(symptom.simpleDescription);

          return (
            <div
              key={symptom.id}
              className={`bg-white dark:bg-slate-900 border rounded-3xl p-6 shadow-sm flex flex-col justify-between transition-all duration-200 hover:shadow-xl ${
                symptom.isEmergency 
                  ? "border-rose-300 dark:border-rose-900 hover:border-rose-500" 
                  : "border-slate-200 dark:border-slate-800 hover:border-teal-500"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-teal-200 dark:border-teal-800 uppercase">
                    {symptom.bodySystem}
                  </span>
                  {symptom.isEmergency && (
                    <span className="bg-rose-600 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                      Urgent Emergency Sign
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {name}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                  {desc}
                </p>
              </div>

              <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between mt-4">
                <span className="text-[11px] font-semibold text-slate-400">
                  {symptom.associatedDiseaseSlugs.length} Related Conditions
                </span>
                <Link
                  href={`/symptoms/${symptom.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-teal-600 hover:text-teal-700"
                >
                  <span>Explore Symptom</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
