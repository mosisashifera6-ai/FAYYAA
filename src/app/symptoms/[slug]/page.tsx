"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useLanguage } from "@/lib/i18n/context";
import { symptomsData, diseasesData } from "@/lib/data/mockData";
import { ArrowLeft, ShieldAlert, Activity, CheckCircle2, ArrowRight, Stethoscope } from "lucide-react";

export default function SingleSymptomPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { t, getLocalized } = useLanguage();

  const symptom = symptomsData.find((s) => s.slug === slug);

  if (!symptom) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold">Symptom Not Found</h2>
        <Link href="/symptoms" className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl text-xs">
          <ArrowLeft className="w-4 h-4" />
          Back to Symptoms
        </Link>
      </div>
    );
  }

  const name = getLocalized(symptom.name);
  const desc = getLocalized(symptom.description);
  const simpleDesc = getLocalized(symptom.simpleDescription);
  const causes = getLocalized(symptom.causes);
  const warningSigns = getLocalized(symptom.warningSigns);
  const whenToSeekCare = getLocalized(symptom.whenToSeekCare);
  const selfCareTips = getLocalized(symptom.selfCareTips);

  const relatedDiseases = diseasesData.filter(d => symptom.associatedDiseaseSlugs.includes(d.slug));

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link
        href="/symptoms"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-emerald-600 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Symptoms Hub
      </Link>

      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-teal-200 dark:border-teal-800">
            {symptom.bodySystem}
          </span>
          {symptom.isEmergency && (
            <span className="bg-rose-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
              Emergency Warning Sign
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight">
          {name}
        </h1>

        <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
          {desc}
        </p>
      </div>

      {symptom.isEmergency && (
        <div className="bg-rose-950/40 border border-rose-800/80 rounded-3xl p-6 text-rose-100 space-y-2 shadow-lg">
          <div className="flex items-center gap-2 text-rose-400 font-bold text-sm uppercase tracking-wider">
            <ShieldAlert className="w-5 h-5" />
            <span>Emergency Action Warning</span>
          </div>
          <p className="text-xs md:text-sm font-semibold leading-relaxed">
            {warningSigns}
          </p>
          <div className="pt-2">
            <a href="tel:907" className="inline-flex items-center gap-2 px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs">
              Call Emergency Helpline 907
            </a>
          </div>
        </div>
      )}

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 space-y-8 shadow-sm">
        <section className="space-y-2">
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">Simple Explanation</h3>
          <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {simpleDesc}
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">Common Causes</h3>
          <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {causes}
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">When to Seek Medical Care</h3>
          <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {whenToSeekCare}
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">Safe Self-Care & Hydration Tips</h3>
          <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
            {selfCareTips}
          </p>
        </section>

        {relatedDiseases.length > 0 && (
          <section className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">Potentially Associated Health Conditions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {relatedDiseases.map((d) => (
                <Link
                  key={d.id}
                  href={`/diseases/${d.slug}`}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 hover:border-teal-500 transition-colors group flex items-center justify-between"
                >
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-teal-600">
                      {getLocalized(d.title)}
                    </h4>
                    <p className="text-[11px] text-slate-500 line-clamp-1">
                      {getLocalized(d.simpleDescription)}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-teal-600 group-hover:translate-x-1 transition-all shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
