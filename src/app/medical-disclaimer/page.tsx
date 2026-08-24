"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/context";
import { siteConfig } from "@/config/site";
import { ShieldAlert, CheckCircle2, ArrowLeft } from "lucide-react";

export default function MedicalDisclaimerPage() {
  const { t } = useLanguage();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-emerald-600">
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>

      <div className="space-y-4">
        <span className="bg-rose-100 text-rose-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          Official Policy
        </span>
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white">
          Medical Disclaimer & Public Safety Policy
        </h1>
        <p className="text-sm text-slate-500">
          Last updated: August 2026 • FAYYAA Health Education Platform
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 space-y-6 text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed shadow-sm">
        
        <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-800 text-rose-200 space-y-2">
          <div className="flex items-center gap-2 font-bold text-rose-400">
            <ShieldAlert className="w-5 h-5" />
            <span>1. Educational Purpose Only (Not Medical Diagnosis)</span>
          </div>
          <p>
            {t("globalDisclaimer")}
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">2. No Doctor-Patient Relationship</h3>
          <p>
            Interaction with the FAYYAA platform, including search tools, interactive body explorers, educational calculators, or the FAYYAA AI Assistant, does NOT establish a doctor-patient relationship.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">3. Emergency Warning Signs</h3>
          <p>
            If you or someone in your care experiences severe emergency warning signs—such as crushing chest pain, sudden difficulty breathing, severe bleeding, snake bites, or loss of consciousness—do NOT rely on website reading. Immediately call the Ethiopian National Health Emergency Hotline <strong>907</strong> or Red Cross Ambulance <strong>992</strong>.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">4. Evidence-Based Sources</h3>
          <p>
            All medical topics published on FAYYAA undergo rigorous review against clinical guidelines from the Ethiopian Ministry of Health (MoH), World Health Organization (WHO), and peer-reviewed research literature.
          </p>
        </div>

      </div>
    </div>
  );
}
