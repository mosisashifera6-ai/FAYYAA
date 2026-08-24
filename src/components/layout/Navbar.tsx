"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/context";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { siteConfig } from "@/config/site";
import { 
  Heart, 
  Search, 
  Menu, 
  X, 
  PhoneCall, 
  Sparkles, 
  Activity, 
  BookOpen, 
  ShieldAlert, 
  Stethoscope,
  Bot
} from "lucide-react";

export function Navbar() {
  const { t, language } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const taglineText = siteConfig.tagline[language] || siteConfig.tagline.en;

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-colors">
      {/* Top Emergency & Trust Alert Bar */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-emerald-900 text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 font-medium truncate">
            <span className="bg-rose-500 text-white px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider animate-pulse">
              Emergency
            </span>
            <span className="truncate hidden sm:inline">
              National Health Emergency Hotline (Ethiopia): <strong className="underline">907</strong> | Red Cross: <strong className="underline">992</strong>
            </span>
            <span className="truncate sm:hidden">
              Health Hotline: <strong>907</strong>
            </span>
          </div>
          <div className="flex items-center gap-4 text-[11px] opacity-90">
            <span className="hidden md:inline-flex items-center gap-1">
              <Stethoscope className="w-3.5 h-3.5 text-emerald-300" />
              Medically Responsible Education
            </span>
            <Link 
              href="/ai-assistant" 
              className="bg-emerald-700/80 hover:bg-emerald-600 px-2.5 py-0.5 rounded-full flex items-center gap-1 font-semibold text-white transition-all"
            >
              <Bot className="w-3.5 h-3.5 text-teal-200" />
              FAYYAA AI
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Tagline */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <Heart className="w-6 h-6 fill-white text-emerald-600" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-white font-sans">
                  {siteConfig.name}
                </span>
                <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-widest border border-emerald-200 dark:border-emerald-800">
                  Ethiopia
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 max-w-[280px] sm:max-w-xs truncate">
                {taglineText}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-slate-700 dark:text-slate-200">
            <Link 
              href="/diseases" 
              className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              {t("navDiseases")}
            </Link>
            <Link 
              href="/symptoms" 
              className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              {t("navSymptoms")}
            </Link>
            <Link 
              href="/body" 
              className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              {t("navBodyExplorer")}
            </Link>
            <Link 
              href="/nutrition" 
              className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              {t("navNutrition")}
            </Link>
            <Link 
              href="/maternal-health" 
              className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              {t("navMaternalChild")}
            </Link>
            <Link 
              href="/mental-health" 
              className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              {t("navMentalHealth")}
            </Link>
            <Link 
              href="/first-aid" 
              className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-rose-600 dark:text-rose-400 font-semibold transition-colors flex items-center gap-1"
            >
              <ShieldAlert className="w-4 h-4" />
              {t("navFirstAid")}
            </Link>
          </nav>

          {/* Right Action Tools: Search & Global Language Switcher */}
          <div className="hidden sm:flex items-center gap-3">
            <Link 
              href="/search"
              className="p-2.5 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Search Health Hub"
            >
              <Search className="w-5 h-5" />
            </Link>

            <LanguageSwitcher />
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <LanguageSwitcher />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-2 pb-6 space-y-2 animate-in slide-in-from-top duration-200">
          <Link
            href="/search"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium"
          >
            <Search className="w-5 h-5 text-emerald-600" />
            <span>Search Diseases, Symptoms & Topics</span>
          </Link>
          <div className="grid grid-cols-2 gap-2 pt-2">
            <Link
              href="/diseases"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold text-sm flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-emerald-600" />
              {t("navDiseases")}
            </Link>
            <Link
              href="/symptoms"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-900 dark:text-teal-200 font-semibold text-sm flex items-center gap-2"
            >
              <Activity className="w-4 h-4 text-teal-600" />
              {t("navSymptoms")}
            </Link>
            <Link
              href="/body"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-900 dark:text-indigo-200 font-semibold text-sm flex items-center gap-2"
            >
              <Heart className="w-4 h-4 text-indigo-600" />
              {t("navBodyExplorer")}
            </Link>
            <Link
              href="/nutrition"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 font-semibold text-sm flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-amber-600" />
              {t("navNutrition")}
            </Link>
          </div>
          <div className="space-y-1 pt-2">
            <Link
              href="/maternal-health"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-lg text-sm text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-100"
            >
              {t("navMaternalChild")}
            </Link>
            <Link
              href="/mental-health"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-lg text-sm text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-100"
            >
              {t("navMentalHealth")}
            </Link>
            <Link
              href="/first-aid"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-lg text-sm text-rose-600 dark:text-rose-400 font-semibold hover:bg-rose-50"
            >
              {t("navFirstAid")}
            </Link>
            <Link
              href="/facilities"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-lg text-sm text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-100"
            >
              {t("navFacilities")}
            </Link>
            <Link
              href="/ai-assistant"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-4 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white font-bold text-sm shadow-md"
            >
              <span className="flex items-center gap-2">
                <Bot className="w-5 h-5" />
                Ask FAYYAA AI Assistant
              </span>
              <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">New</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
