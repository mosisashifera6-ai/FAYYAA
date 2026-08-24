"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/lib/i18n/context";
import { siteConfig } from "@/config/site";
import { categoriesData, diseasesData, healthVideosData, healthAnimationsData } from "@/lib/data/mockData";
import { BodyExplorer } from "@/components/explorer/BodyExplorer";
import { DailyQuizWidget } from "@/components/tools/DailyQuizWidget";
import { 
  Search, 
  Sparkles, 
  ArrowRight, 
  ShieldAlert, 
  CheckCircle2, 
  Play, 
  Heart, 
  Activity, 
  Apple, 
  Baby, 
  Brain, 
  Bug, 
  User, 
  Cross, 
  BookOpen, 
  ExternalLink,
  Bot
} from "lucide-react";

export default function HomePage() {
  const { t, language, getLocalized } = useLanguage();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const featuredDiseases = diseasesData.filter((d) => d.isFeatured);

  return (
    <div className="space-y-16 pb-16">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-900 via-teal-900 to-slate-900 text-white pt-12 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/20 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
          
          <div className="inline-flex items-center gap-2 bg-emerald-800/60 border border-emerald-500/30 px-4 py-1.5 rounded-full text-xs font-semibold text-emerald-200 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Medically Responsible Multilingual Knowledge Hub</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.15]">
            {t("heroTitle")}
          </h1>

          <p className="text-base sm:text-xl text-emerald-100/90 max-w-2xl mx-auto leading-relaxed font-normal">
            {t("heroSubtitle")}
          </p>

          {/* Search Input Bar */}
          <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto relative">
            <div className="relative flex items-center shadow-2xl rounded-2xl overflow-hidden bg-white dark:bg-slate-800 p-2 border border-slate-200 dark:border-slate-700">
              <Search className="w-6 h-6 text-slate-400 ml-3 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("searchPlaceholder")}
                className="w-full px-4 py-3 bg-transparent text-slate-900 dark:text-white placeholder-slate-400 font-medium text-sm md:text-base focus:outline-none"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-emerald-600/30 shrink-0"
              >
                {t("searchBtn")}
              </button>
            </div>
          </form>

          {/* Popular Search Keyword Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs">
            <span className="text-emerald-300 font-medium">{t("popularSearches")}</span>
            {["Malaria", "Diabetes", "Hypertension", "Tuberculosis", "Pregnancy", "Mental Health", "Nutrition", "First Aid"].map((kw) => (
              <button
                key={kw}
                onClick={() => router.push(`/search?q=${encodeURIComponent(kw)}`)}
                className="bg-white/10 hover:bg-white/20 border border-white/15 px-3 py-1 rounded-full text-slate-200 transition-colors"
              >
                {kw}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* 2. EMERGENCY WARNING & QUICK ASSIST BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-rose-900 via-rose-800 to-amber-900 text-white rounded-3xl p-6 md:p-8 shadow-xl border border-rose-700/50 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-400/40 flex items-center justify-center text-rose-300 shrink-0">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <span className="bg-rose-500 text-white text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full tracking-wider">
                Emergency Warning Signs
              </span>
              <h3 className="text-lg md:text-xl font-black">{t("warningSignsTitle")}</h3>
              <p className="text-xs md:text-sm text-rose-100/90 max-w-2xl">
                Chest pain radiating to arm, sudden unconsciousness, severe difficulty breathing, or severe snake bites require immediate emergency medical care.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="tel:907"
              className="px-5 py-3 bg-white text-rose-900 font-black text-sm rounded-2xl hover:bg-rose-50 transition-colors shadow-lg shadow-white/10 flex items-center gap-2"
            >
              Call 907 (EPHI)
            </a>
            <Link
              href="/first-aid"
              className="px-5 py-3 bg-rose-950/60 hover:bg-rose-950 text-white font-bold text-sm rounded-2xl border border-rose-500/40 transition-colors"
            >
              First Aid Guides
            </Link>
          </div>
        </div>
      </section>

      {/* 3. FEATURED HEALTH TOPICS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Medical Knowledge</span>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white">
              {t("featuredDiseasesTitle")}
            </h2>
          </div>
          <Link
            href="/diseases"
            className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 group"
          >
            <span>{t("viewAll")}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredDiseases.map((disease) => {
            const title = getLocalized(disease.title);
            const summary = getLocalized(disease.simpleDescription);

            return (
              <div
                key={disease.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:border-emerald-500/50 transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
                      {disease.categorySlug.replace("-", " ").toUpperCase()}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">
                      Reviewed: {disease.lastReviewed}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors">
                    {title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {summary}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between mt-4">
                  <span className="text-[11px] font-semibold text-slate-500">
                    By {disease.medicalReviewer.split(",")[0]}
                  </span>
                  <Link
                    href={`/diseases/${disease.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:text-emerald-700"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. EXPLORE BY CATEGORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Health Domains</span>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white">
            {t("categoriesTitle")}
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
          {categoriesData.map((cat) => {
            const title = getLocalized(cat.title);
            const desc = getLocalized(cat.description);

            return (
              <Link
                key={cat.id}
                href={`/diseases?category=${cat.slug}`}
                className={`p-6 rounded-3xl border transition-all duration-200 hover:scale-[1.02] flex flex-col justify-between ${cat.color}`}
              >
                <div className="space-y-2">
                  <h3 className="font-bold text-base md:text-lg">{title}</h3>
                  <p className="text-xs opacity-90 line-clamp-2">{desc}</p>
                </div>
                <div className="pt-4 flex items-center justify-end">
                  <ArrowRight className="w-5 h-5 opacity-70" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. INTERACTIVE BODY SYSTEM EXPLORER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BodyExplorer />
      </section>

      {/* 6. LEARN THROUGH VIDEO & ANIMATION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xs font-bold text-teal-600 uppercase tracking-widest">Visual Learning</span>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white">
              {t("learnVideoTitle")}
            </h2>
          </div>
          <Link href="/videos" className="text-xs font-bold text-teal-600 hover:underline">
            View All Videos
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {healthVideosData.map((vid) => {
            const title = getLocalized(vid.title);
            const desc = getLocalized(vid.description);

            return (
              <div
                key={vid.id}
                className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-md flex flex-col md:flex-row group"
              >
                <div className="relative md:w-2/5 h-48 md:h-auto overflow-hidden bg-slate-950">
                  <img
                    src={vid.thumbnail}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-80"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-emerald-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    </div>
                  </div>
                  <span className="absolute bottom-2 right-2 bg-slate-950/80 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                    {vid.duration}
                  </span>
                </div>

                <div className="p-5 md:w-3/5 space-y-3 flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full">
                      Video • {vid.language.toUpperCase()}
                    </span>
                    <h3 className="font-bold text-base text-slate-900 dark:text-white leading-snug">
                      {title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                      {desc}
                    </p>
                  </div>

                  <Link
                    href={`/videos#${vid.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700"
                  >
                    <span>Watch with Subtitles</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. DAILY HEALTH QUIZ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <DailyQuizWidget />
      </section>

      {/* 8. TRUSTED SOURCES & PARTNERSHIPS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Global & National Evidence</span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white">
            {t("trustedSourcesTitle")}
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {siteConfig.trustedSources.map((src, i) => (
            <a
              key={i}
              href={src.url}
              target="_blank"
              rel="noreferrer"
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-emerald-500 transition-colors flex flex-col items-center justify-center gap-1 group text-center"
            >
              <span className="font-black text-sm text-slate-800 dark:text-slate-200 group-hover:text-emerald-600">
                {src.abbreviation}
              </span>
              <span className="text-[11px] text-slate-500 truncate max-w-full">
                {src.name}
              </span>
            </a>
          ))}
        </div>
      </section>

    </div>
  );
}
