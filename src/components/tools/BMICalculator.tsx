"use client";

import React, { useState } from "react";
import { useLanguage } from "@/lib/i18n/context";
import { Calculator, Info, RefreshCw } from "lucide-react";

export function BMICalculator() {
  const { t } = useLanguage();
  const [weightKg, setWeightKg] = useState<string>("65");
  const [heightCm, setHeightCm] = useState<string>("170");
  const [result, setResult] = useState<{ bmi: number; category: string; color: string; advice: string } | null>(null);

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weightKg);
    const h = parseFloat(heightCm) / 100;

    if (!w || !h || w <= 0 || h <= 0) return;

    const bmi = parseFloat((w / (h * h)).toFixed(1));

    let category = "";
    let color = "";
    let advice = "";

    if (bmi < 18.5) {
      category = "Underweight (Hanqina Ulfaatinaa)";
      color = "text-amber-600 bg-amber-50 border-amber-200";
      advice = "Include nutrient-dense Ethiopian foods like teff injera, lentils, milk, and eggs in your diet.";
    } else if (bmi >= 18.5 && bmi < 25) {
      category = "Normal Weight (Ulfaatina Madaalawaa)";
      color = "text-emerald-600 bg-emerald-50 border-emerald-200";
      advice = "Great job! Maintain a balanced diet of whole grains, legumes, fresh vegetables, and 30 mins daily walking.";
    } else if (bmi >= 25 && bmi < 30) {
      category = "Overweight (Ulfaatina Ol'aanaa)";
      color = "text-amber-700 bg-amber-100 border-amber-300";
      advice = "Reduce refined sugars and fried foods. Increase daily physical activity and teff intake.";
    } else {
      category = "Obesity (Baay'ee Ulfaataa)";
      color = "text-rose-600 bg-rose-50 border-rose-200";
      advice = "Consult a health professional for personalized nutritional guidance to protect cardiovascular health.";
    }

    setResult({ bmi, category, color, advice });
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
      <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">BMI Educational Calculator</h3>
          <p className="text-xs text-slate-500">Calculate Body Mass Index to evaluate general weight categories.</p>
        </div>
      </div>

      <form onSubmit={calculateBMI} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            Weight (Kilograms - kg)
          </label>
          <input
            type="number"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            placeholder="e.g. 65"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            Height (Centimeters - cm)
          </label>
          <input
            type="number"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
            placeholder="e.g. 170"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
          />
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-emerald-600/20"
          >
            Calculate BMI
          </button>
        </div>
      </form>

      {result && (
        <div className={`p-5 rounded-2xl border ${result.color} space-y-2 animate-in fade-in duration-200`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider">BMI Result</span>
            <span className="text-2xl font-black">{result.bmi} kg/m²</span>
          </div>
          <p className="font-bold text-sm">{result.category}</p>
          <p className="text-xs opacity-90 leading-relaxed">{result.advice}</p>
        </div>
      )}

      <div className="text-[11px] text-slate-400 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl flex items-start gap-2">
        <Info className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
        <span>BMI is an educational screening tool and does not replace clinical evaluation of muscle mass vs fat composition.</span>
      </div>
    </div>
  );
}
