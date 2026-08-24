"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/context";
import { queryFayyaaAI, AIResponse } from "@/lib/ai-engine";
import { Bot, Send, ShieldAlert, BookOpen, ExternalLink, Sparkles, User, RefreshCcw } from "lucide-react";

interface MessageItem {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  isEmergency?: boolean;
  emergencyAlertText?: string;
  sources?: string[];
  suggestedLinks?: Array<{ title: string; url: string }>;
}

export function AiAssistantPage() {
  const { t, language } = useLanguage();
  const [inputQuery, setInputQuery] = useState("");
  const [messages, setMessages] = useState<MessageItem[]>([
    {
      id: "init",
      sender: "ai",
      text: language === 'om' 
        ? "Nagaa! Ani Gargaaraa FAYYAA AI ti. Dhibee, mallattoo ykn nyaata fayyaa irratti gaaffii barnootaa qabdu na gaafachuu dandeessu."
        : language === 'am'
        ? "ሰላም! እኔ ፋያ ኤአይ ረዳት ነኝ። ስለ በሽታዎች፣ ምልክቶች ወይም ስነ-ምግብ ትምህርታዊ ጥያቄ መጠየቅ ይችላሉ።"
        : "Hello! I am FAYYAA AI Assistant. You can ask me educational questions about diseases, symptoms, nutrition, and first aid.",
      sources: ["MOH Ethiopia", "WHO Guidelines"]
    }
  ]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim()) return;

    const userText = inputQuery.trim();
    setInputQuery("");

    const userMsg: MessageItem = {
      id: Date.now().toString(),
      sender: "user",
      text: userText
    };

    setMessages((prev) => [...prev, userMsg]);

    // Process via RAG Safety Engine
    setTimeout(() => {
      const aiRes: AIResponse = queryFayyaaAI(userText, language);
      const aiMsg: MessageItem = {
        id: (Date.now() + 1).toString(),
        sender: "ai",
        text: aiRes.answer,
        isEmergency: aiRes.isEmergency,
        emergencyAlertText: aiRes.emergencyAlertText,
        sources: aiRes.sources,
        suggestedLinks: aiRes.suggestedLinks
      };
      setMessages((prev) => [...prev, aiMsg]);
    }, 400);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white rounded-3xl p-6 md:p-8 shadow-xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-teal-500 text-slate-950 flex items-center justify-center font-bold shadow-lg">
            <Bot className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black">{t("navAiAssistant")}</h1>
              <span className="bg-teal-400 text-slate-950 text-[10px] font-black uppercase px-2 py-0.5 rounded-full">
                RAG Safety Layer
              </span>
            </div>
            <p className="text-xs text-teal-100/90">
              Verified Medical Knowledge Base • Multilingual Education Engine
            </p>
          </div>
        </div>
      </div>

      {/* Medical Safety Banner */}
      <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-3.5 rounded-2xl text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2">
        <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
        <span>FAYYAA AI provides educational information only and does NOT replace evaluation by a qualified physician.</span>
      </div>

      {/* Chat Messages Container */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 md:p-6 min-h-[420px] max-h-[550px] overflow-y-auto space-y-4 shadow-sm">
        {messages.map((msg) => {
          const isUser = msg.sender === "user";

          return (
            <div key={msg.id} className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
              {!isUser && (
                <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div className={`max-w-xl space-y-2 ${isUser ? "items-end text-right" : "items-start"}`}>
                
                {/* Emergency Red Alert Box */}
                {msg.isEmergency && msg.emergencyAlertText && (
                  <div className="bg-rose-950 border border-rose-700 text-rose-100 p-4 rounded-2xl text-xs font-bold space-y-2 text-left">
                    <div className="flex items-center gap-1.5 text-rose-400">
                      <ShieldAlert className="w-4 h-4" />
                      <span>EMERGENCY ALERT</span>
                    </div>
                    <p>{msg.emergencyAlertText}</p>
                  </div>
                )}

                {/* Message Content */}
                <div className={`p-4 rounded-2xl text-xs md:text-sm font-medium leading-relaxed ${
                  isUser
                    ? "bg-emerald-600 text-white rounded-br-none"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-bl-none text-left"
                }`}>
                  <p className="whitespace-pre-line">{msg.text}</p>

                  {/* Suggested Guide Links */}
                  {msg.suggestedLinks && msg.suggestedLinks.length > 0 && (
                    <div className="pt-3 border-t border-slate-200 dark:border-slate-700 mt-3 space-y-1">
                      <span className="text-[10px] font-bold uppercase text-emerald-600 block">Related Guide:</span>
                      {msg.suggestedLinks.map((link, idx) => (
                        <Link
                          key={idx}
                          href={link.url}
                          className="text-xs font-bold text-emerald-600 underline hover:text-emerald-700 block"
                        >
                          → {link.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Sources Attribution */}
                {msg.sources && msg.sources.length > 0 && (
                  <div className="flex items-center gap-1 text-[10px] text-slate-400">
                    <BookOpen className="w-3 h-3 text-emerald-500" />
                    <span>Sources: {msg.sources.join(", ")}</span>
                  </div>
                )}

              </div>

              {isUser && (
                <div className="w-8 h-8 rounded-xl bg-slate-800 text-white flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Chat Input Form */}
      <form onSubmit={handleSendMessage} className="flex gap-2">
        <input
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          placeholder="Ask FAYYAA AI a health question (e.g. How to prevent malaria?)"
          className="flex-1 px-4 py-3 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-2xl border border-slate-200 dark:border-slate-800 text-xs md:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
        />
        <button
          type="submit"
          disabled={!inputQuery.trim()}
          className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs md:text-sm rounded-2xl transition-all shadow-md shadow-emerald-600/20 flex items-center gap-1.5 shrink-0"
        >
          <span>Ask</span>
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
}

export default AiAssistantPage;
