"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { skills, categoryLabels, type SkillCategory } from "@/lib/data";
import {
  ArrowLeft, Star, Tag, User,
  Terminal, ChevronRight, Copy, Check,
  Zap, Code, Gamepad2, Bot, MessageCircle, Home,
} from "lucide-react";
import { useState } from "react";

/* ── Per-category config (matches skill card) ─────────────────── */
const categoryConfig: Record<string, {
  gradient: string;
  heroBg: string;
  badge: string;
  Icon: React.ComponentType<{ className?: string }>;
}> = {
  "productivity":    { gradient: "from-amber-400 to-orange-500",  heroBg: "from-amber-500 via-orange-500 to-red-500",     badge: "bg-amber-500/20 text-amber-200 border-amber-400/30",    Icon: Zap           },
  "developer-tools": { gradient: "from-indigo-500 to-violet-600", heroBg: "from-indigo-600 via-violet-600 to-purple-600",  badge: "bg-indigo-500/20 text-indigo-200 border-indigo-400/30", Icon: Code          },
  "entertainment":   { gradient: "from-pink-500 to-rose-500",     heroBg: "from-pink-500 via-rose-500 to-red-500",         badge: "bg-pink-500/20 text-pink-200 border-pink-400/30",       Icon: Gamepad2      },
  "automation":      { gradient: "from-cyan-500 to-teal-500",     heroBg: "from-cyan-600 via-teal-500 to-emerald-500",     badge: "bg-cyan-500/20 text-cyan-200 border-cyan-400/30",       Icon: Bot           },
  "communication":   { gradient: "from-blue-500 to-sky-500",      heroBg: "from-blue-600 via-sky-500 to-cyan-500",         badge: "bg-blue-500/20 text-blue-200 border-blue-400/30",       Icon: MessageCircle },
  "smart-home":      { gradient: "from-emerald-500 to-green-500", heroBg: "from-emerald-600 via-green-500 to-teal-500",    badge: "bg-emerald-500/20 text-emerald-200 border-emerald-400/30", Icon: Home        },
};

const fallbackConfig = categoryConfig["developer-tools"];

function StatRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
      <span className="text-sm text-slate-500 dark:text-slate-400">{label}</span>
      <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{children}</span>
    </div>
  );
}

export default function SkillDetailPage() {
  const params = useParams();
  const [copied, setCopied] = useState(false);
  const skill = skills.find((s) => s.id === params.id);

  const handleCopy = async () => {
    if (!skill) return;
    await navigator.clipboard.writeText(`clawhub install ${skill.name}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!skill) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-6xl">🔍</p>
          <h1 className="text-2xl font-bold">Skill 未找到</h1>
          <Link href="/skills" className="inline-flex items-center gap-2 text-indigo-600 hover:underline text-sm font-medium">
            <ArrowLeft className="w-4 h-4" /> 返回 Skills 市场
          </Link>
        </div>
      </div>
    );
  }

  const cfg = categoryConfig[skill.category] ?? fallbackConfig;
  const CategoryIcon = cfg.Icon;
  const fullStars = Math.floor(skill.rating);
  const hasHalf   = skill.rating - fullStars >= 0.5;

  return (
    <div className="min-h-screen bg-background">

      {/* ── Hero banner (accounts for fixed navbar h-16) ── */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${cfg.heroBg} pt-24 pb-10`}>
        {/* grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px]" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          {/* ← Back link — lives inside the hero, always white */}
          <Link
            href="/skills"
            className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm font-medium mb-8 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            返回 Skills 市场
          </Link>

          {/* Skill identity */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 max-w-4xl">
            {/* Icon */}
            <div className={`shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br ${cfg.gradient} flex items-center justify-center shadow-2xl ring-4 ring-white/20`}>
              <CategoryIcon className="w-10 h-10 text-white" />
            </div>

            {/* Title block */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${cfg.badge}`}>
                  <CategoryIcon className="w-3 h-3" />
                  {categoryLabels[skill.category as SkillCategory]}
                </span>
                <span className="px-2 py-1 rounded-full text-xs font-mono font-semibold bg-white/15 text-white/90 border border-white/20">
                  v{skill.version}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-1">
                {skill.displayName}
              </h1>
              <p className="text-white/70 text-sm">by {skill.author}</p>
            </div>

            {/* Quick stats */}
            <div className="shrink-0 flex items-center gap-4 sm:gap-6 text-white/80">
              <div className="text-center">
                <div className="text-xl font-bold text-white">
                  {skill.installs >= 1000 ? (skill.installs / 1000).toFixed(1) + "k" : skill.installs}
                </div>
                <div className="text-[11px] text-white/60 mt-0.5">安装</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-white flex items-center gap-1 justify-center">
                  <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
                  {skill.rating}
                </div>
                <div className="text-[11px] text-white/60 mt-0.5">评分</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Body ── */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {/* ── Left: main content ── */}
          <div className="lg:col-span-2 space-y-6">

            {/* Description */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-3">简介</h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {skill.description}
              </p>
            </div>

            {/* README */}
            {skill.readme && (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
                <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-4">详细说明</h2>
                <pre className="bg-slate-50 dark:bg-slate-950 rounded-xl p-5 overflow-x-auto text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap font-mono border border-slate-200 dark:border-slate-800">
                  {skill.readme}
                </pre>
              </div>
            )}

            {/* Examples */}
            {skill.examples && skill.examples.length > 0 && (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
                <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-indigo-500" />
                  使用示例
                </h2>
                <div className="space-y-2.5">
                  {skill.examples.map((ex, i) => (
                    <div key={i} className="flex items-start gap-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl px-4 py-3 border border-slate-100 dark:border-slate-800">
                      <ChevronRight className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                      <span className="text-sm text-slate-700 dark:text-slate-300">{ex}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Requirements */}
            {skill.requirements && skill.requirements.length > 0 && (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
                <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-4">系统要求</h2>
                <ul className="space-y-2">
                  {skill.requirements.map((req, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 bg-gradient-to-r ${cfg.gradient}`} />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* ── Right: sidebar ── */}
          <div className="space-y-5">

            {/* Install card */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <button
                onClick={handleCopy}
                className={`w-full h-11 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-200 ${
                  copied
                    ? "bg-emerald-500 text-white"
                    : `bg-gradient-to-r ${cfg.gradient} text-white hover:opacity-90 active:scale-[0.98]`
                }`}
              >
                {copied ? <><Check className="w-4 h-4" />已复制</> : <><Copy className="w-4 h-4" />复制安装命令</>}
              </button>
              <div className="bg-slate-950 rounded-xl px-4 py-3 flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <code className="text-green-400 font-mono text-xs">
                  clawhub install {skill.name}
                </code>
              </div>
            </div>

            {/* Stats */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 pt-4 pb-2">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">统计</h3>
              <StatRow label="安装次数">{skill.installs.toLocaleString()}</StatRow>
              <StatRow label="评分">
                <span className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className={`w-3.5 h-3.5 ${i < fullStars ? "text-amber-400" : i === fullStars && hasHalf ? "text-amber-300" : "text-slate-200 dark:text-slate-700"}`} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                  <span className="ml-1">{skill.rating}</span>
                </span>
              </StatRow>
              <StatRow label="版本">v{skill.version}</StatRow>
              <StatRow label="更新时间">{skill.updatedAt}</StatRow>
            </div>

            {/* Author */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">开发者</h3>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${cfg.gradient} flex items-center justify-center`}>
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">@{skill.author}</p>
                  <p className="text-xs text-slate-400">Skill 作者</p>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5" />标签
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {skill.tags.map((tag) => (
                  <span key={tag} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Back link */}
            <Link
              href="/skills"
              className="flex items-center justify-center gap-2 w-full h-10 rounded-xl border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-indigo-600 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              返回 Skills 市场
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
