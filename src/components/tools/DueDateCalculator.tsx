"use client";

import React, { useState } from "react";
import { Calendar, Heart, ShieldAlert, Sparkles } from "lucide-react";

export function DueDateCalculator() {
  const [lmpDate, setLmpDate] = useState<string>("");
  const [result, setResult] = useState<{ dueFormatted: string; weeksGestation: number; trimester: string } | null>(null);

  const calculateDueDate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lmpDate) return;

    const lmp = new Date(lmpDate);
    if (isNaN(lmp.getTime())) return;

    // Naegele's rule: LMP + 280 days (40 weeks)
    const due = new Date(lmp.getTime() + 280 * 24 * 60 * 60 * 1000);
    const now = new Date();
    
    const diffDays = Math.floor((now.getTime() - lmp.getTime()) / (1000 * 60 * 60 * 24));
    const weeksGestation = Math.max(0, Math.floor(diffDays / 7));

    let trimester = "First Trimester (Weeks 1 - 12)";
    if (weeksGestation > 12 && weeksGestation <= 27) {
      trimester = "Second Trimester (Weeks 13 - 27)";
    } else if (weeksGestation > 27) {
      trimester = "Third Trimester (Weeks 28 - 40)";
    }

    setResult({
      dueFormatted: due.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
      weeksGestation,
      trimester
    });
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
      <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="w-10 h-10 rounded-2xl bg-pink-600 text-white flex items-center justify-center font-bold">
          <Calendar className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">Pregnancy Due Date Estimator</h3>
          <p className="text-xs text-slate-500">Estimate expected delivery date based on Last Menstrual Period (LMP).</p>
        </div>
      </div>

      <form onSubmit={calculateDueDate} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            First Day of Last Menstrual Period (LMP)
          </label>
          <input
            type="date"
            value={lmpDate}
            onChange={(e) => setLmpDate(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-pink-600 hover:bg-pink-700 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-pink-600/20"
        >
          Calculate Estimated Due Date
        </button>
      </form>

      {result && (
        <div className="p-5 rounded-2xl bg-pink-50 dark:bg-pink-950/40 border border-pink-200 dark:border-pink-800 space-y-3 animate-in fade-in duration-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-pink-800 dark:text-pink-300">Estimated Due Date</span>
            <span className="text-xl font-black text-pink-900 dark:text-pink-100">{result.dueFormatted}</span>
          </div>
          <div className="text-xs text-slate-700 dark:text-slate-300 space-y-1">
            <p><strong>Current Gestation:</strong> ~{result.weeksGestation} weeks pregnant</p>
            <p><strong>Current Stage:</strong> {result.trimester}</p>
          </div>
          <div className="text-[11px] text-pink-900 dark:text-pink-200 bg-white/80 dark:bg-slate-900/80 p-3 rounded-xl border border-pink-200/60 dark:border-pink-800/60 flex items-start gap-2">
            <Heart className="w-4 h-4 text-pink-600 shrink-0 mt-0.5" />
            <span>Schedule at least 4 Antenatal Care (ANC) clinic visits. Contact a health center immediately if experiencing severe headache or bleeding.</span>
          </div>
        </div>
      )}
    </div>
  );
}
