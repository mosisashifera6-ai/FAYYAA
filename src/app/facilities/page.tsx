"use client";

import React, { useState } from "react";
import { useLanguage } from "@/lib/i18n/context";
import { healthFacilitiesData } from "@/lib/data/mockData";
import { Hospital, PhoneCall, MapPin, Search, CheckCircle2, ShieldAlert } from "lucide-react";

export default function FacilitiesPage() {
  const { t } = useLanguage();
  const [selectedRegion, setSelectedRegion] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFacilities = healthFacilitiesData.filter((fac) => {
    const matchesRegion = selectedRegion === "all" || fac.region === selectedRegion;
    const matchesQ = !searchQuery || fac.name.toLowerCase().includes(searchQuery.toLowerCase()) || fac.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesQ;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-900 to-teal-900 text-white rounded-3xl p-8 md:p-12 shadow-xl space-y-4">
        <span className="bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-emerald-500/30">
          Verified Directory
        </span>
        <h1 className="text-3xl md:text-5xl font-black">
          {t("navFacilities")} Directory (Ethiopia)
        </h1>
        <p className="text-xs md:text-sm text-emerald-100/90 max-w-2xl leading-relaxed">
          Search verified hospitals, specialized referral centers, clinics, laboratories, and pharmacies across Addis Ababa, Oromia, Amhara, and regional states.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full md:w-auto pb-2 md:pb-0">
          <span className="text-xs font-bold text-slate-400 mr-1">Region:</span>
          {["all", "Addis Ababa", "Oromia", "Amhara", "SNNPR", "Sidama"].map((region) => (
            <button
              key={region}
              onClick={() => setSelectedRegion(region)}
              className={`px-4 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all ${
                selectedRegion === region
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
              }`}
            >
              {region === "all" ? "All Regions" : region}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search hospital or city..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
          />
        </div>

      </div>

      {/* Facilities Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFacilities.map((fac) => (
          <div
            key={fac.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                  {fac.type}
                </span>
                {fac.emergencyAvailable && (
                  <span className="bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-[10px] font-bold px-2 py-0.5 rounded-full">
                    24/7 Emergency
                  </span>
                )}
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                {fac.name}
              </h3>

              <div className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                <p className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{fac.address}, {fac.city} ({fac.region})</span>
                </p>
                <p className="flex items-center gap-1.5 font-bold text-emerald-600 dark:text-emerald-400 pt-1">
                  <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                  <span>{fac.phone}</span>
                </p>
              </div>

              <div className="pt-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Services:</span>
                <div className="flex flex-wrap gap-1">
                  {fac.services.map((s, i) => (
                    <span key={i} className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-semibold px-2 py-0.5 rounded-md">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-emerald-600 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Verified Health Facility
              </span>
              <a
                href={`tel:${fac.phone}`}
                className="px-3 py-1 bg-emerald-600 text-white font-bold rounded-lg text-xs"
              >
                Call
              </a>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
