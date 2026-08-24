"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/context";
import { BodySystem } from "@/types";
import { diseasesData, symptomsData } from "@/lib/data/mockData";
import { Heart, Activity, Brain, ShieldAlert, ArrowRight, Stethoscope } from "lucide-react";

interface BodyPartConfig {
  id: BodySystem;
  label: { en: string; om: string; am: string };
  icon: string;
  color: string;
}

const bodyParts: BodyPartConfig[] = [
  { id: "brain", label: { en: "Brain & Nervous System", om: "Sammuu & Sirna Aadaa", am: "አእምሮ እና ነርቭ" }, icon: "🧠", color: "from-purple-500 to-indigo-600" },
  { id: "heart", label: { en: "Heart & Blood Circulation", om: "Onnee & Naannoo Dhiigaa", am: "ልብ እና የደም ስር" }, icon: "❤️", color: "from-rose-500 to-red-600" },
  { id: "lungs", label: { en: "Lungs & Respiratory System", om: "Somba & Sirna Hargansuu", am: "ሳንባ እና የመተንፈሻ አካል" }, icon: "🫁", color: "from-blue-500 to-cyan-600" },
  { id: "digestive", label: { en: "Stomach & Digestion", om: "Garaa & Daakuu Nyaataa", am: "ጨጓራ እና የምግብ መፈጨት" }, icon: "🩺", color: "from-amber-500 to-emerald-600" },
  { id: "liver", label: { en: "Liver", om: "Tiruu", am: "ጉበት" }, icon: "🧪", color: "from-yellow-600 to-amber-700" },
  { id: "kidneys", label: { en: "Kidneys & Urinary System", om: "Kalee & Sirna Fincaan", am: "ኩላሊት እና የሽንት አካላት" }, icon: "💧", color: "from-teal-500 to-emerald-600" },
  { id: "reproductive", label: { en: "Reproductive System", om: "Sirna Wal-Hormaataa", am: "የስነ-ተዋልዶ አካል" }, icon: "🌸", color: "from-pink-500 to-rose-600" },
  { id: "blood", label: { en: "Blood & Immunity", om: "Dhiiga & Ittisa Qaamaa", am: "ደም እና የበሽታ መከላከል" }, icon: "🩸", color: "from-red-600 to-rose-700" },
  { id: "skin", label: { en: "Skin & Hair", om: "Gogaa & Rifaasa", am: "ቆዳ እና ፀጉር" }, icon: "✨", color: "from-orange-400 to-amber-500" },
  { id: "bones", label: { en: "Bones & Joints", om: "Lafee & Wal-Qabsiisa", am: "አጥንት እና መገጣጠሚያ" }, icon: "🦴", color: "from-slate-600 to-slate-800" },
];

export function BodyExplorer() {
  const { language, getLocalized } = useLanguage();
  const [selectedPart, setSelectedPart] = useState<BodySystem>("heart");

  const activePart = bodyParts.find((b) => b.id === selectedPart) || bodyParts[1];

  // Filter diseases & symptoms by selected organ
  const relatedDiseases = diseasesData.filter((d) => d.bodySystem === selectedPart);
  const relatedSymptoms = symptomsData.filter((s) => s.bodySystem === selectedPart);

  return (
    <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-10 border border-slate-800 shadow-2xl">
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
        <span className="bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-emerald-500/30">
          Interactive Anatomy
        </span>
        <h2 className="text-2xl md:text-3xl font-black">
          Human Body Anatomical Explorer
        </h2>
        <p className="text-xs md:text-sm text-slate-400">
          Click an organ or body system to discover associated health topics, diseases, emergency warning signs, and prevention guidelines.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Organ Selector Buttons Grid */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-3">
          {bodyParts.map((part) => {
            const isSelected = selectedPart === part.id;
            const label = part.label[language] || part.label.en;

            return (
              <button
                key={part.id}
                onClick={() => setSelectedPart(part.id)}
                className={`p-3.5 rounded-2xl border text-left transition-all duration-200 flex items-center gap-3 ${
                  isSelected
                    ? `bg-gradient-to-r ${part.color} border-white/40 shadow-xl scale-[1.03] text-white`
                    : "bg-slate-800/60 border-slate-700/60 text-slate-300 hover:bg-slate-800 hover:border-slate-600"
                }`}
              >
                <span className="text-2xl">{part.icon}</span>
                <div>
                  <span className="text-xs font-bold block leading-tight">{label}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Organ Display Panel */}
        <div className="lg:col-span-7 bg-slate-800/80 border border-slate-700 rounded-3xl p-6 md:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-700/80 pb-4">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${activePart.color} flex items-center justify-center text-2xl shadow-lg`}>
                {activePart.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  {activePart.label[language] || activePart.label.en}
                </h3>
                <span className="text-xs text-emerald-400 font-medium">
                  {relatedDiseases.length} Diseases • {relatedSymptoms.length} Symptoms
                </span>
              </div>
            </div>
          </div>

          {/* Related Diseases Section */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Stethoscope className="w-4 h-4 text-emerald-400" />
              Associated Diseases
            </h4>
            {relatedDiseases.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {relatedDiseases.map((d) => (
                  <Link
                    key={d.id}
                    href={`/diseases/${d.slug}`}
                    className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-700 hover:border-emerald-500 transition-colors group"
                  >
                    <div className="flex items-center justify-between">
                      <h5 className="font-bold text-sm text-white group-hover:text-emerald-400 transition-colors">
                        {getLocalized(d.title)}
                      </h5>
                      <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                    </div>
                    <p className="text-[11px] text-slate-400 line-clamp-2 mt-1">
                      {getLocalized(d.simpleDescription)}
                    </p>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500 italic">No specific diseases listed for this category yet.</p>
            )}
          </div>

          {/* Related Symptoms Section */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-teal-400" />
              Organ Symptoms & Warning Signs
            </h4>
            {relatedSymptoms.length > 0 ? (
              <div className="space-y-2">
                {relatedSymptoms.map((s) => (
                  <Link
                    key={s.id}
                    href={`/symptoms/${s.slug}`}
                    className={`block p-3 rounded-xl border transition-colors ${
                      s.isEmergency 
                        ? "bg-rose-950/40 border-rose-800/80 text-rose-200 hover:bg-rose-900/60" 
                        : "bg-slate-900/60 border-slate-700 text-slate-200 hover:bg-slate-900"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold">{getLocalized(s.name)}</span>
                      {s.isEmergency && (
                        <span className="bg-rose-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase">
                          Emergency Sign
                        </span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500 italic">No specific symptoms recorded for this body area.</p>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
