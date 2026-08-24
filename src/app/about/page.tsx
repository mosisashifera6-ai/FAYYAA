"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/context";
import { siteConfig } from "@/config/site";
import { Heart, Globe, ShieldCheck, Stethoscope, ArrowRight } from "lucide-react";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          Public Health Mission
        </span>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
          About {siteConfig.name}
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 font-medium">
          {siteConfig.description.en}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-3 shadow-sm">
          <Globe className="w-8 h-8 text-emerald-600" />
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">3 Languages</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Medically responsible health education available in Afaan Oromoo, Amharic, and English for all citizens.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-3 shadow-sm">
          <ShieldCheck className="w-8 h-8 text-teal-600" />
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">Evidence-Based</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Reviewed against Ethiopian Ministry of Health and WHO clinical guidelines by licensed medical reviewers.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-3 shadow-sm">
          <Stethoscope className="w-8 h-8 text-indigo-600" />
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">Low-Bandwidth Mobile First</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Engineered for low-end mobile devices and offline reading across urban and rural Ethiopian communities.
          </p>
        </div>
      </div>

    </div>
  );
}
