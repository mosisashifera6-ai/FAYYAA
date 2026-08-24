"use client";

import React, { useState } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { useLanguage } from "@/lib/i18n/context";
import { diseasesData } from "@/lib/data/mockData";
import { LiteracyToggle } from "@/components/encyclopedia/LiteracyToggle";
import { AudioPlayer } from "@/components/encyclopedia/AudioPlayer";
import { TrustBadge } from "@/components/encyclopedia/TrustBadge";
import { InteractiveAnimation } from "@/components/media/InteractiveAnimation";
import { healthAnimationsData } from "@/lib/data/mockData";
import { 
  ShieldAlert, 
  Stethoscope, 
  Activity, 
  CheckCircle2, 
  HelpCircle, 
  Sparkles, 
  Play, 
  ArrowLeft, 
  Bookmark, 
  Share2, 
  AlertTriangle 
} from "lucide-react";

export default function SingleDiseasePage() {
  const params = useParams();
  const slug = params.slug as string;
  const { t, language, getLocalized } = useLanguage();

  const disease = diseasesData.find((d) => d.slug === slug);
  const [literacyMode, setLiteracyMode] = useState<'simple' | 'detailed'>('simple');
  const [savedOffline, setSavedOffline] = useState(false);

  if (!disease) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold">Health Topic Not Found</h2>
        <p className="text-sm text-slate-500">We couldn't find the medical topic you are looking for.</p>
        <Link href="/diseases" className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl text-xs">
          <ArrowLeft className="w-4 h-4" />
          Back to Disease Hub
        </Link>
      </div>
    );
  }

  const title = getLocalized(disease.title);
  const summary = getLocalized(disease.summary);
  const simpleDesc = getLocalized(disease.simpleDescription);
  const causes = getLocalized(disease.causes);
  const riskFactors = getLocalized(disease.riskFactors);
  const symptoms = getLocalized(disease.symptoms);
  const transmission = disease.transmission ? getLocalized(disease.transmission) : null;
  const diagnosis = getLocalized(disease.diagnosis);
  const treatment = getLocalized(disease.treatmentOverview);
  const prevention = getLocalized(disease.prevention);
  const complications = getLocalized(disease.complications);
  const emergencySigns = getLocalized(disease.emergencySigns);

  // Full article text for TTS narration
  const fullTextToRead = `${title}. ${simpleDesc}. Symptoms include: ${symptoms}. Prevention: ${prevention}.`;

  const relatedAnimation = disease.animationSlug 
    ? healthAnimationsData.find(a => a.slug === disease.animationSlug)
    : null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Top Breadcrumb & Action Bar */}
      <div className="flex items-center justify-between">
        <Link
          href="/diseases"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-emerald-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Diseases
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSavedOffline(!savedOffline)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border ${
              savedOffline
                ? "bg-emerald-600 text-white border-emerald-600"
                : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100"
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>{savedOffline ? t("savedOffline") : t("saveOffline")}</span>
          </button>
        </div>
      </div>

      {/* Article Header & Controls */}
      <div className="space-y-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-emerald-200 dark:border-emerald-800">
              {disease.categorySlug.replace("-", " ")}
            </span>
            <span className="bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-rose-200 dark:border-rose-800">
              {disease.severity} Risk
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight">
            {title}
          </h1>

          <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
            {summary}
          </p>
        </div>

        {/* Interactive Controls Bar: Explain Simply & Speech Narration */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <LiteracyToggle mode={literacyMode} onToggle={(m) => setLiteracyMode(m)} />
          <AudioPlayer text={fullTextToRead} />
        </div>

        {/* Verified Medical Review Badge */}
        <TrustBadge
          medicalReviewer={disease.medicalReviewer}
          lastReviewed={disease.lastReviewed}
          sources={disease.sources}
        />
      </div>

      {/* EMERGENCY WARNING HIGHLIGHT BOX */}
      <div className="bg-rose-950/40 border border-rose-800/80 rounded-3xl p-6 text-rose-100 space-y-2 shadow-lg">
        <div className="flex items-center gap-2 text-rose-400 font-bold text-sm uppercase tracking-wider">
          <ShieldAlert className="w-5 h-5" />
          <span>Emergency Danger Signs (Seek Immediate Medical Care)</span>
        </div>
        <p className="text-xs md:text-sm font-semibold leading-relaxed">
          {emergencySigns}
        </p>
      </div>

      {/* MAIN ARTICLE BODY (SIMPLE VS DEEP LEARNING MODE) */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-10 space-y-10 shadow-sm">
        
        {/* Quick Simple Overview if Simple Mode */}
        {literacyMode === 'simple' && (
          <div className="p-5 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 space-y-2">
            <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-sm">
              <Sparkles className="w-4 h-4" />
              <span>Simple Summary (Salphaatti)</span>
            </div>
            <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
              {simpleDesc}
            </p>
          </div>
        )}

        {/* Symptoms Section */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
            <Activity className="w-5 h-5 text-emerald-600" />
            Signs and Symptoms
          </h2>
          <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line font-normal">
            {symptoms}
          </p>
        </section>

        {/* Causes & Risk Factors */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
            <Stethoscope className="w-5 h-5 text-teal-600" />
            Causes & Risk Factors
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs md:text-sm text-slate-700 dark:text-slate-300">
            <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 space-y-1">
              <strong className="block text-slate-900 dark:text-white font-bold mb-1">Causes:</strong>
              <p className="leading-relaxed">{causes}</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 space-y-1">
              <strong className="block text-slate-900 dark:text-white font-bold mb-1">Risk Factors:</strong>
              <p className="leading-relaxed">{riskFactors}</p>
            </div>
          </div>
        </section>

        {/* Transmission (if applicable) */}
        {transmission && (
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
              <CheckCircle2 className="w-5 h-5 text-indigo-600" />
              How Transmission Happens
            </h2>
            <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {transmission}
            </p>
          </section>
        )}

        {/* Diagnosis & Treatment */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
            <Stethoscope className="w-5 h-5 text-amber-600" />
            Diagnosis & Medical Treatment
          </h2>
          <div className="space-y-3 text-xs md:text-sm text-slate-700 dark:text-slate-300">
            <div>
              <strong className="text-slate-900 dark:text-white font-bold block mb-1">Clinical Diagnosis:</strong>
              <p className="leading-relaxed">{diagnosis}</p>
            </div>
            <div>
              <strong className="text-slate-900 dark:text-white font-bold block mb-1">General Treatment Overview:</strong>
              <p className="leading-relaxed">{treatment}</p>
            </div>
          </div>
          
          <div className="bg-amber-50 dark:bg-amber-950/40 p-4 rounded-2xl border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>Educational Warning: FAYYAA does not prescribe medications directly to individuals. Always take prescription drugs strictly under a licensed physician's guidance.</span>
          </div>
        </section>

        {/* Prevention Guidelines */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            Prevention First
          </h2>
          <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
            {prevention}
          </p>
        </section>

        {/* Complications */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
            <ShieldAlert className="w-5 h-5 text-rose-600" />
            Potential Complications
          </h2>
          <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {complications}
          </p>
        </section>

        {/* Interactive 2D Visual Animation Player (if available) */}
        {relatedAnimation && (
          <section className="pt-4">
            <InteractiveAnimation animation={relatedAnimation} />
          </section>
        )}

        {/* Myth vs Fact Section */}
        {disease.mythsVsFacts.length > 0 && (
          <section className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              Myth vs Fact
            </h2>
            <div className="space-y-3">
              {disease.mythsVsFacts.map((mf, i) => (
                <div key={i} className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 space-y-2 text-xs md:text-sm">
                  <p className="text-purple-900 dark:text-purple-300 font-bold">
                    ❌ Myth: {getLocalized(mf.myth)}
                  </p>
                  <p className="text-slate-800 dark:text-slate-200 font-medium">
                    ✅ {getLocalized(mf.fact)}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* FAQs Accordion */}
        {disease.faqs.length > 0 && (
          <section className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-teal-600" />
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {disease.faqs.map((faq, i) => (
                <div key={i} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 space-y-1.5">
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs md:text-sm">
                    Q: {getLocalized(faq.question)}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {getLocalized(faq.answer)}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>

    </div>
  );
}
