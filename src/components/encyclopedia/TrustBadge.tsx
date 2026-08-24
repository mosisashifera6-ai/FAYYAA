"use client";

import React, { useState } from "react";
import { useLanguage } from "@/lib/i18n/context";
import { CheckCircle2, Shield, ExternalLink, X, BookOpen } from "lucide-react";

interface TrustBadgeProps {
  medicalReviewer: string;
  lastReviewed: string;
  sources: string[];
}

export function TrustBadge({ medicalReviewer, lastReviewed, sources }: TrustBadgeProps) {
  const { t } = useLanguage();
  const [sourcesOpen, setSourcesOpen] = useState(false);

  return (
    <>
      <div className="bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-emerald-600/20">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-emerald-900 dark:text-emerald-200">{t("verifiedBadge")}</span>
              <span className="text-[10px] bg-emerald-200/60 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-300 font-semibold px-2 py-0.5 rounded-full">
                Evidence-Based
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-400 mt-0.5">
              {t("reviewedBy")} <strong className="text-slate-800 dark:text-slate-200">{medicalReviewer}</strong> • {t("lastReviewed")} {lastReviewed}
            </p>
          </div>
        </div>

        <button
          onClick={() => setSourcesOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold hover:border-emerald-500 transition-colors shrink-0"
        >
          <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
          <span>{t("sources")} ({sources.length})</span>
        </button>
      </div>

      {/* Sources Modal Drawer */}
      {sourcesOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-emerald-600" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Verified Scientific References</h3>
              </div>
              <button
                onClick={() => setSourcesOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              This health topic has been synthesized from authoritative clinical guidelines and peer-reviewed medical publications:
            </p>

            <ul className="space-y-2.5">
              {sources.map((src, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
                  <ExternalLink className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="font-medium">{src}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <button
                onClick={() => setSourcesOpen(false)}
                className="w-full py-2.5 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold rounded-xl text-xs hover:opacity-90 transition-opacity"
              >
                Close References
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
