"use client";

import React, { useState } from "react";
import { useLanguage } from "@/lib/i18n/context";
import { HealthAnimation } from "@/types";
import { Play, Pause, ChevronRight, ChevronLeft, Sparkles, Activity } from "lucide-react";

interface InteractiveAnimationProps {
  animation: HealthAnimation;
}

export function InteractiveAnimation({ animation }: InteractiveAnimationProps) {
  const { language, getLocalized } = useLanguage();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const currentStep = animation.steps[currentStepIndex];

  const handleNext = () => {
    if (currentStepIndex < animation.steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    } else {
      setCurrentStepIndex(0);
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  return (
    <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 shadow-2xl space-y-6">
      {/* Title & Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-teal-600 text-white flex items-center justify-center font-bold">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-teal-400 uppercase tracking-widest">Interactive Visual Learning</span>
            <h3 className="font-bold text-lg">{getLocalized(animation.title)}</h3>
          </div>
        </div>
        <span className="text-xs font-semibold bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">
          Step {currentStepIndex + 1} of {animation.steps.length}
        </span>
      </div>

      {/* SVG Canvas Animation Container */}
      <div className="relative bg-slate-950 rounded-2xl border border-slate-800 h-64 md:h-80 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
        
        {/* Dynamic Graphic Simulation */}
        <div className="relative w-full max-w-md h-40 flex items-center justify-center">
          {currentStep.diagramType === "mosquito-skin" && (
            <div className="flex items-center justify-center gap-8 animate-pulse">
              <div className="w-20 h-20 rounded-full bg-rose-500/20 border-2 border-rose-500 flex items-center justify-center text-4xl">
                🦟
              </div>
              <div className="h-1 bg-gradient-to-r from-rose-500 to-amber-500 w-24 relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-amber-400 animate-ping" />
              </div>
              <div className="w-20 h-20 rounded-full bg-red-600/30 border-2 border-red-500 flex items-center justify-center text-3xl">
                🩸
              </div>
            </div>
          )}

          {currentStep.diagramType === "liver-cells" && (
            <div className="grid grid-cols-3 gap-4">
              <div className="w-16 h-16 rounded-2xl bg-amber-600/30 border border-amber-500 flex items-center justify-center text-2xl animate-bounce">
                🧫
              </div>
              <div className="w-16 h-16 rounded-2xl bg-amber-600/40 border border-amber-400 flex items-center justify-center text-2xl animate-pulse">
                🧫
              </div>
              <div className="w-16 h-16 rounded-2xl bg-amber-600/30 border border-amber-500 flex items-center justify-center text-2xl animate-bounce">
                🧫
              </div>
            </div>
          )}

          {currentStep.diagramType === "rbc-burst" && (
            <div className="flex items-center justify-center gap-4">
              <div className="w-24 h-24 rounded-full bg-rose-600 border-4 border-rose-400 flex items-center justify-center text-3xl shadow-xl shadow-rose-600/50 animate-spin">
                🔴
              </div>
            </div>
          )}

          {currentStep.diagramType === "normal-artery" && (
            <div className="w-full h-16 rounded-full bg-emerald-950 border-2 border-emerald-500/60 p-2 flex items-center justify-around">
              <div className="w-8 h-8 rounded-full bg-rose-600 animate-pulse" />
              <div className="w-8 h-8 rounded-full bg-rose-600 animate-pulse" />
              <div className="w-8 h-8 rounded-full bg-rose-600 animate-pulse" />
            </div>
          )}

          {currentStep.diagramType === "damaged-artery" && (
            <div className="w-full h-16 rounded-full bg-rose-950 border-4 border-rose-600 p-2 flex items-center justify-around relative">
              <div className="absolute inset-0 bg-rose-500/20 animate-ping rounded-full" />
              <div className="w-8 h-8 rounded-full bg-rose-500" />
              <div className="w-8 h-8 rounded-full bg-rose-700" />
            </div>
          )}
        </div>

        {/* Step Caption Overlay */}
        <div className="mt-4 bg-slate-900/90 border border-slate-800 p-4 rounded-xl max-w-xl w-full">
          <h4 className="font-bold text-emerald-400 text-sm">{getLocalized(currentStep.title)}</h4>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">{getLocalized(currentStep.description)}</p>
        </div>
      </div>

      {/* Step Navigation Controls */}
      <div className="flex items-center justify-between">
        <button
          onClick={handlePrev}
          disabled={currentStepIndex === 0}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous Step
        </button>

        <div className="flex items-center gap-2">
          {animation.steps.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentStepIndex(idx)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentStepIndex === idx ? "bg-emerald-500 scale-125" : "bg-slate-700 hover:bg-slate-600"
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shadow-md shadow-emerald-600/20"
        >
          Next Step
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
