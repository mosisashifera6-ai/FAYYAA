"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/context";
import { siteConfig } from "@/config/site";
import { Heart, ShieldCheck, PhoneCall, ExternalLink, Send, Video, MessageCircle, Globe } from "lucide-react";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-24 lg:pb-12 border-t border-slate-800">
      {/* Medical Disclaimer Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-4 text-xs text-slate-400">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <h4 className="text-white font-bold text-sm mb-1">Medically Responsible Health Education</h4>
            <p className="leading-relaxed">
              {t("globalDisclaimer")}
            </p>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
        
        {/* Brand & About Column */}
        <div className="lg:col-span-2 space-y-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-bold shadow-lg shadow-emerald-600/30">
              <Heart className="w-5 h-5 fill-white text-emerald-600" />
            </div>
            <span className="text-2xl font-black text-white tracking-tight">{siteConfig.name}</span>
          </Link>
          <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
            {t("footerAboutText")}
          </p>
          <div className="pt-2 flex items-center gap-3">
            <span className="text-xs text-slate-400 font-medium">Official Channels:</span>
            <a href="https://telegram.org" target="_blank" rel="noreferrer" title="Telegram Channel" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors">
              <Send className="w-4 h-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" title="YouTube Channel" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors">
              <Video className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" title="Facebook Page" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors">
              <Globe className="w-4 h-4" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" title="Instagram" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-pink-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors">
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Health Knowledge Hub */}
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Knowledge Hub</h4>
          <ul className="space-y-2.5 text-xs">
            <li><Link href="/diseases" className="hover:text-emerald-400 transition-colors">Disease Encyclopedia</Link></li>
            <li><Link href="/symptoms" className="hover:text-emerald-400 transition-colors">Symptom Explorer</Link></li>
            <li><Link href="/body" className="hover:text-emerald-400 transition-colors">Human Body Anatomy</Link></li>
            <li><Link href="/nutrition" className="hover:text-emerald-400 transition-colors">Ethiopian Nutrition</Link></li>
            <li><Link href="/maternal-health" className="hover:text-emerald-400 transition-colors">Maternal & Child Health</Link></li>
            <li><Link href="/mental-health" className="hover:text-emerald-400 transition-colors">Mental Wellbeing</Link></li>
            <li><Link href="/first-aid" className="hover:text-rose-400 transition-colors text-rose-400 font-semibold">First Aid Emergency</Link></li>
          </ul>
        </div>

        {/* Multimedia & Tools */}
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Interactive Tools</h4>
          <ul className="space-y-2.5 text-xs">
            <li><Link href="/videos" className="hover:text-emerald-400 transition-colors">Educational Videos</Link></li>
            <li><Link href="/animations" className="hover:text-emerald-400 transition-colors">Disease Animations</Link></li>
            <li><Link href="/facilities" className="hover:text-emerald-400 transition-colors">Health Facilities Finder</Link></li>
            <li><Link href="/health-tools" className="hover:text-emerald-400 transition-colors">BMI & Due Date Calculators</Link></li>
            <li><Link href="/ai-assistant" className="hover:text-teal-300 font-bold text-teal-400 flex items-center gap-1">FAYYAA AI Assistant</Link></li>
            <li><Link href="/admin" className="hover:text-emerald-400 transition-colors">Editorial & Admin CMS</Link></li>
          </ul>
        </div>

        {/* Emergency Helplines (Ethiopia) */}
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs text-rose-400">Ethiopian Helplines</h4>
          <div className="space-y-3 text-xs">
            <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl">
              <span className="text-slate-400 text-[10px] block">Public Health Emergency (EPHI)</span>
              <a href="tel:907" className="text-lg font-black text-rose-400 hover:underline flex items-center gap-1.5 mt-0.5">
                <PhoneCall className="w-4 h-4" />
                907
              </a>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl">
              <span className="text-slate-400 text-[10px] block">Red Cross Ambulance</span>
              <a href="tel:992" className="text-lg font-black text-emerald-400 hover:underline flex items-center gap-1.5 mt-0.5">
                <PhoneCall className="w-4 h-4" />
                992
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Copyright & Trust Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <p>{t("copyright")}</p>
        <div className="flex items-center gap-6">
          <Link href="/privacy" className="hover:text-slate-300">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-slate-300">Terms of Use</Link>
          <Link href="/medical-disclaimer" className="hover:text-slate-300">Medical Disclaimer</Link>
        </div>
      </div>
    </footer>
  );
}
