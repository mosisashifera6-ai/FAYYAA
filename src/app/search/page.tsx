"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/lib/i18n/context";
import { searchHealthContent, SearchResultItem } from "@/lib/search";
import { Search, ArrowRight, BookOpen, AlertCircle } from "lucide-react";

function SearchFormContent() {
  const { t, language } = useLanguage();
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQ);
  const [activeTab, setActiveTab] = useState<string>("all");
  const [results, setResults] = useState<SearchResultItem[]>([]);

  useEffect(() => {
    if (query.trim()) {
      const res = searchHealthContent(query, language);
      setResults(res);
    } else {
      setResults([]);
    }
  }, [query, language]);

  const filteredResults = results.filter((r) => {
    if (activeTab === "all") return true;
    return r.type === activeTab;
  });

  return (
    <div className="space-y-8">
      <div className="space-y-4 text-center">
        {/* Big Search Input */}
        <div className="max-w-2xl mx-auto relative pt-2">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a disease, symptom, medicine (e.g. malaria, wabaa, fever, ትኩሳት)..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-medium text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-lg"
          />
        </div>
      </div>

      {query.trim() && (
        <div className="space-y-6">
          {/* Result Filter Tabs */}
          <div className="flex items-center justify-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            {["all", "disease", "symptom", "nutrition", "first-aid"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 text-xs font-bold rounded-xl uppercase transition-all ${
                  activeTab === tab
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                }`}
              >
                {tab === "all" ? `All Results (${results.length})` : tab}
              </button>
            ))}
          </div>

          {/* Results List */}
          {filteredResults.length > 0 ? (
            <div className="space-y-4">
              {filteredResults.map((item) => (
                <Link
                  key={item.id}
                  href={item.url}
                  className="block p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 transition-all shadow-sm group"
                >
                  <div className="flex items-center justify-between">
                    <span className="bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                      {item.badge}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-2 group-hover:text-emerald-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                    {item.summary}
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            /* SEARCH WITH NO RESULTS STATE (Prompt Section 52) */
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center space-y-4">
              <AlertCircle className="w-12 h-12 text-amber-500 mx-auto" />
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">We couldn't find this topic</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                No matching results found for "{query}". You can request our medical team to publish an article on this topic or explore popular topics below.
              </p>

              <div className="pt-2 flex flex-wrap justify-center gap-2 text-xs">
                <span className="text-slate-400 font-medium">Try searching:</span>
                {["Malaria", "Diabetes", "Hypertension", "Pregnancy", "First Aid"].map((kw) => (
                  <button
                    key={kw}
                    onClick={() => setQuery(kw)}
                    className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full text-slate-700 dark:text-slate-300 hover:bg-emerald-50 font-semibold"
                  >
                    {kw}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">
          Multilingual Global Search Engine
        </h1>
        <p className="text-xs md:text-sm text-slate-500 max-w-lg mx-auto">
          Search diseases, symptoms, nutrition topics, first aid emergency steps, and medicines in Afaan Oromoo, Amharic, or English.
        </p>
      </div>

      <Suspense fallback={<div className="p-8 text-center text-xs text-slate-400">Loading Search Engine...</div>}>
        <SearchFormContent />
      </Suspense>
    </div>
  );
}
