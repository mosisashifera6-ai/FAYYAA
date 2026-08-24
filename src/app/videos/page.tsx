"use client";

import React, { useState } from "react";
import { useLanguage } from "@/lib/i18n/context";
import { healthVideosData } from "@/lib/data/mockData";
import { Play, Video, Search, CheckCircle2 } from "lucide-react";

export default function VideosPage() {
  const { t, language, getLocalized } = useLanguage();
  const [selectedLang, setSelectedLang] = useState<string>("all");

  const filteredVideos = healthVideosData.filter((v) => {
    return selectedLang === "all" || v.language === selectedLang;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      <div className="bg-gradient-to-r from-emerald-900 to-teal-900 text-white rounded-3xl p-8 md:p-12 shadow-xl space-y-4">
        <span className="bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-emerald-500/30">
          Health Education Video Library
        </span>
        <h1 className="text-3xl md:text-5xl font-black">
          {t("navVideos")} Center
        </h1>
        <p className="text-xs md:text-sm text-emerald-100/90 max-w-2xl leading-relaxed">
          Watch short, high-impact medical educational videos with native subtitles in Afaan Oromoo, Amharic, and English.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
        <span className="text-xs font-bold text-slate-500 mr-2">Filter Language:</span>
        {["all", "om", "am", "en"].map((lang) => (
          <button
            key={lang}
            onClick={() => setSelectedLang(lang)}
            className={`px-4 py-1.5 text-xs font-bold rounded-xl uppercase transition-all ${
              selectedLang === lang
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
            }`}
          >
            {lang === "all" ? "All Languages" : lang === "om" ? "Afaan Oromoo" : lang === "am" ? "አማርኛ" : "English"}
          </button>
        ))}
      </div>

      {/* Videos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredVideos.map((video) => {
          const title = getLocalized(video.title);
          const desc = getLocalized(video.description);

          return (
            <div
              key={video.id}
              id={video.slug}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-lg space-y-4"
            >
              {/* Embed Video Iframe */}
              <div className="relative aspect-video bg-slate-950">
                <iframe
                  src={video.videoUrl}
                  title={title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                    {video.language.toUpperCase()} • {video.duration}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">
                    Reviewed: {video.medicalReviewer}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {desc}
                </p>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 font-medium">
                  <strong>Transcript:</strong> {getLocalized(video.transcript)}
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
