"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { LanguageCode, LocalizedText } from "@/types";
import { uiTranslations } from "./translations";

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string) => string;
  getLocalized: (textObj?: LocalizedText | null, fallback?: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>("om"); // Default Afaan Oromoo / English / Amharic

  useEffect(() => {
    const saved = localStorage.getItem("fayyaa_lang") as LanguageCode;
    if (saved && (saved === "en" || saved === "om" || saved === "am")) {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    localStorage.setItem("fayyaa_lang", lang);
  };

  const t = (key: string): string => {
    const translation = uiTranslations[key];
    if (!translation) return key;
    return translation[language] || translation.en || key;
  };

  const getLocalized = (textObj?: LocalizedText | null, fallback = ""): string => {
    if (!textObj) return fallback;
    return textObj[language] || textObj.en || textObj.om || textObj.am || fallback;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, getLocalized }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
