"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/context";
import { firstAidTopicsData } from "@/lib/data/mockData";
import { ShieldAlert, PhoneCall, AlertOctagon, CheckCircle2, ArrowRight } from "lucide-react";

export default function FirstAidPage() {
  const { t, language, getLocalized } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-rose-900 via-rose-800 to-amber-900 text-white rounded-3xl p-8 md:p-12 shadow-xl space-y-4">
        <span className="bg-rose-500/20 text-rose-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-rose-500/30">
          Emergency Action Library
        </span>
        <h1 className="text-3xl md:text-5xl font-black">
          {t("navFirstAid")} Center
        </h1>
        <p className="text-xs md:text-sm text-rose-100/90 max-w-2xl leading-relaxed">
          Step-by-step visual emergency first aid instructions for snake bites, burns, choking, bleeding, fractures, and seizures.
        </p>
        
        <div className="pt-2 flex flex-wrap gap-4">
          <a
            href="tel:907"
            className="px-5 py-3 bg-white text-rose-900 font-black text-sm rounded-2xl hover:bg-rose-50 transition-colors shadow-lg flex items-center gap-2"
          >
            <PhoneCall className="w-4 h-4 text-rose-600" />
            National Emergency: 907
          </a>
          <a
            href="tel:992"
            className="px-5 py-3 bg-rose-950 text-white font-bold text-sm rounded-2xl border border-rose-500/40 hover:bg-rose-900 transition-colors flex items-center gap-2"
          >
            <PhoneCall className="w-4 h-4 text-rose-400" />
            Red Cross Ambulance: 992
          </a>
        </div>
      </div>

      {/* Safety Warning */}
      <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-2xl p-4 text-xs text-rose-900 dark:text-rose-200 flex items-center gap-3">
        <AlertOctagon className="w-5 h-5 text-rose-600 shrink-0" />
        <span>CRITICAL NOTICE: First aid provides temporary stabilization and does NOT replace immediate evaluation by a hospital clinician or trained ambulance paramedics.</span>
      </div>

      {/* First Aid Cards Grid */}
      <div className="space-y-8">
        {firstAidTopicsData.map((topic) => {
          const title = getLocalized(topic.title);
          const overview = getLocalized(topic.overview);
          const warning = getLocalized(topic.warningAlert);
          const emergencyNotice = getLocalized(topic.emergencyNotice);

          return (
            <div
              key={topic.id}
              id={topic.slug}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-md space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-bold shadow-md">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h2>
                    <span className="text-xs text-rose-600 dark:text-rose-400 font-semibold">Urgent First Aid Procedure</span>
                  </div>
                </div>
              </div>

              <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {overview}
              </p>

              {/* Critical Danger Warning Alert */}
              <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-800 text-rose-200 text-xs font-bold leading-relaxed">
                ⚠️ {warning}
              </div>

              {/* Step-by-Step Action Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {topic.steps.map((step) => (
                  <div key={step.stepNumber} className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 space-y-2">
                    <span className="w-7 h-7 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center">
                      {step.stepNumber}
                    </span>
                    <h4 className="font-bold text-xs text-slate-900 dark:text-white">
                      {getLocalized(step.title)}
                    </h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                      {getLocalized(step.description)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200 font-semibold flex items-center justify-between">
                <span>{emergencyNotice}</span>
                <a href="tel:907" className="px-3 py-1.5 bg-emerald-600 text-white font-bold rounded-xl text-xs shrink-0">
                  Call Now
                </a>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
