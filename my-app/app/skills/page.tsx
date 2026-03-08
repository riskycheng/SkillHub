"use client";

import { useState } from "react";
import { FlipSkillCard } from "@/components/flip-skill-card";
import { skills, type SkillCategory } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Search, Sparkles } from "lucide-react";

const categories: { id: SkillCategory | "all"; label: string; emoji: string }[] = [
  { id: "all",              label: "全部",      emoji: "✦" },
  { id: "productivity",     label: "生产力",    emoji: "⚡" },
  { id: "developer-tools",  label: "开发者工具", emoji: "⌨️" },
  { id: "entertainment",    label: "娱乐",      emoji: "🎮" },
  { id: "automation",       label: "自动化",    emoji: "🤖" },
  { id: "communication",    label: "通讯",      emoji: "💬" },
  { id: "smart-home",       label: "智能家居",  emoji: "🏠" },
];

export default function SkillsPage() {
  const [searchQuery, setSearchQuery]       = useState("");
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | "all">("all");

  const filteredSkills = skills.filter((skill) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      skill.displayName.toLowerCase().includes(q) ||
      skill.description.toLowerCase().includes(q)  ||
      skill.tags.some((t) => t.toLowerCase().includes(q));
    const matchesCategory = selectedCategory === "all" || skill.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 dark:from-indigo-900 dark:via-purple-900 dark:to-pink-900 pt-32 pb-16">
        {/* subtle grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px]" />
        {/* glow blobs */}
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-pink-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 text-white/90 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            {skills.length} 个技能可用
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-4 tracking-tight">
            Skills 市场
          </h1>
          <p className="text-lg text-white/80 max-w-xl mx-auto">
            探索 OpenClaw 技能生态，一键安装，让 AI 助手真正做到实事
          </p>
        </div>
      </section>

      {/* ── Sticky search + filter bar ── */}
      <section className="sticky top-16 z-20 bg-background/95 backdrop-blur-xl border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-3 py-4 items-center justify-between">

            {/* Search */}
            <div className="relative w-full md:w-80 shrink-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <Input
                placeholder="搜索 Skills…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-9 text-sm rounded-xl bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 focus-visible:ring-indigo-500"
              />
            </div>

            {/* Category pills */}
            <div className="flex flex-wrap gap-1.5 justify-center md:justify-end">
              {categories.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`
                      inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl
                      text-xs font-semibold border transition-all duration-150
                      ${active
                        ? "bg-indigo-600 text-white border-indigo-600 shadow-sm shadow-indigo-500/30"
                        : "bg-transparent text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                      }
                    `}
                  >
                    <span className="text-[13px] leading-none">{cat.emoji}</span>
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Grid ── */}
      <section className="py-10">
        <div className="container mx-auto px-4">

          {/* Result count */}
          <p className="text-xs text-slate-400 mb-6">
            {filteredSkills.length === skills.length
              ? `共 ${skills.length} 个 Skills`
              : `找到 ${filteredSkills.length} 个结果`}
          </p>

          {filteredSkills.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-32 gap-3 text-center">
              <span className="text-5xl">🔍</span>
              <p className="text-lg font-semibold text-slate-700 dark:text-slate-300">没有找到匹配的 Skills</p>
              <p className="text-sm text-slate-400">换个关键词或分类试试？</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredSkills.map((skill) => (
                <FlipSkillCard key={skill.id} skill={skill} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
