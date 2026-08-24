"use client";

import React, { useState } from "react";
import { useLanguage } from "@/lib/i18n/context";
import { diseasesData, healthFacilitiesData } from "@/lib/data/mockData";
import { LayoutDashboard, FileText, CheckSquare, Languages, Hospital, Users, Settings, Plus, Edit, ShieldCheck } from "lucide-react";

export default function AdminPage() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<string>("dashboard");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* Admin Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-slate-800 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xl shadow-lg">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black">{t("navAdmin")}</h1>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                Medical Editorial Workflow
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Role: <strong className="text-white">Medical Reviewer / Super Admin</strong> • FAYYAA Knowledge Management
            </p>
          </div>
        </div>

        <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-md">
          <Plus className="w-4 h-4" />
          Create New Health Article
        </button>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3 overflow-x-auto no-scrollbar">
        {[
          { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
          { id: "diseases", label: "Diseases & Articles", icon: FileText },
          { id: "reviews", label: "Medical Review Queue (3)", icon: CheckSquare },
          { id: "translations", label: "Multilingual Status", icon: Languages },
          { id: "facilities", label: "Facilities Management", icon: Hospital },
          { id: "settings", label: "System Settings", icon: Settings },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all flex items-center gap-2 ${
                isActive
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content 1: Dashboard Analytics */}
      {activeTab === "dashboard" && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-xs text-slate-400 font-bold uppercase">Published Articles</span>
              <p className="text-2xl font-black text-slate-900 dark:text-white">30 Diseases</p>
              <span className="text-[10px] text-emerald-600 font-semibold">100% Medically Reviewed</span>
            </div>
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-xs text-slate-400 font-bold uppercase">Languages</span>
              <p className="text-2xl font-black text-slate-900 dark:text-white">3 Languages</p>
              <span className="text-[10px] text-teal-600 font-semibold">Afaan Oromoo, Amharic, EN</span>
            </div>
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-xs text-slate-400 font-bold uppercase">Emergency Searches</span>
              <p className="text-2xl font-black text-slate-900 dark:text-white">1,420</p>
              <span className="text-[10px] text-rose-600 font-semibold">Snake Bite & Chest Pain</span>
            </div>
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-xs text-slate-400 font-bold uppercase">Verified Facilities</span>
              <p className="text-2xl font-black text-slate-900 dark:text-white">14 Centers</p>
              <span className="text-[10px] text-indigo-600 font-semibold">Regional Coverage</span>
            </div>
          </div>

          {/* Published Articles Management Table */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">Disease Knowledge Repository</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase">
                    <th className="pb-3">Disease Title</th>
                    <th className="pb-3">Category</th>
                    <th className="pb-3">Medical Reviewer</th>
                    <th className="pb-3">Last Reviewed</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {diseasesData.slice(0, 5).map((d) => (
                    <tr key={d.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="py-3 font-bold text-slate-900 dark:text-white">{d.title.en}</td>
                      <td className="py-3 text-slate-500">{d.categorySlug}</td>
                      <td className="py-3 text-slate-500">{d.medicalReviewer.split(",")[0]}</td>
                      <td className="py-3 text-slate-500">{d.lastReviewed}</td>
                      <td className="py-3">
                        <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold px-2 py-0.5 rounded-full text-[10px]">
                          Published
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <button className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 text-slate-700 dark:text-slate-300 rounded-lg font-semibold">
                          Edit Article
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab Content 2: Other admin features placeholder */}
      {activeTab !== "dashboard" && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center space-y-3">
          <CheckSquare className="w-10 h-10 text-emerald-600 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Admin Management Tab: {activeTab.toUpperCase()}</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Content workflow systems operational. Super admins and medical reviewers can publish, translate, and review articles.
          </p>
        </div>
      )}

    </div>
  );
}
