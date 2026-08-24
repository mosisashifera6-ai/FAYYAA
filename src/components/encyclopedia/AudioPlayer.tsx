"use client";

import React, { useState } from "react";
import { audioEngine } from "@/lib/audio";
import { useLanguage } from "@/lib/i18n/context";
import { Volume2, VolumeX, Pause, Play } from "lucide-react";

interface AudioPlayerProps {
  text: string;
}

export function AudioPlayer({ text }: AudioPlayerProps) {
  const { language, t } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayPause = () => {
    if (isPlaying) {
      audioEngine.stop();
      setIsPlaying(false);
    } else {
      const success = audioEngine.speak(
        text,
        language,
        () => setIsPlaying(false),
        () => setIsPlaying(false)
      );
      if (success) {
        setIsPlaying(true);
      }
    }
  };

  return (
    <button
      onClick={handlePlayPause}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ${
        isPlaying
          ? "bg-amber-500 text-white animate-pulse shadow-amber-500/20"
          : "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100"
      }`}
    >
      {isPlaying ? (
        <>
          <Pause className="w-4 h-4" />
          <span>{t("pauseAudio")}</span>
        </>
      ) : (
        <>
          <Volume2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>{t("listenAudio")}</span>
        </>
      )}
    </button>
  );
}
