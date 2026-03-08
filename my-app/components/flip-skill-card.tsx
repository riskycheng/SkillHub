"use client";

import { useState } from "react";
import Link from "next/link";
import { Skill, categoryLabels } from "@/lib/data";
import {
  Download, Check,
  Zap, Code, Gamepad2, Bot, MessageCircle, Home,
  Github, Terminal, Mail, Music, Cloud, FileText,
  BrainCircuit, Sun, Lightbulb, MessageSquare,
} from "lucide-react";

/* ── Per-category config ─────────────────────────────────────── */
const categoryConfig: Record<string, {
  gradient: string;
  badge: string;
  dot: string;
  Icon: React.ComponentType<{ className?: string }>;
}> = {
  "productivity":     { gradient: "from-amber-400 to-orange-500",   badge: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-700/40",   dot: "bg-amber-400",   Icon: Zap          },
  "developer-tools":  { gradient: "from-indigo-500 to-violet-600",  badge: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-300 dark:border-indigo-700/40", dot: "bg-indigo-500",  Icon: Code         },
  "entertainment":    { gradient: "from-pink-500 to-rose-500",      badge: "bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-900/30 dark:text-pink-300 dark:border-pink-700/40",           dot: "bg-pink-500",    Icon: Gamepad2     },
  "automation":       { gradient: "from-cyan-500 to-teal-500",      badge: "bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-900/30 dark:text-cyan-300 dark:border-cyan-700/40",           dot: "bg-cyan-500",    Icon: Bot          },
  "communication":    { gradient: "from-blue-500 to-sky-500",       badge: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-700/40",           dot: "bg-blue-500",    Icon: MessageCircle },
  "smart-home":       { gradient: "from-emerald-500 to-green-500",  badge: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-700/40", dot: "bg-emerald-500", Icon: Home },
};

/* Fallback icon map for skill.icon string */
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BrainCircuit, MessageSquare, Terminal, Mail, Sun, Lightbulb,
  Music, MessageCircle, Github, Cloud, Home, FileText,
};

interface FlipSkillCardProps {
  skill: Skill;
}

export function FlipSkillCard({ skill }: FlipSkillCardProps) {
  const [copied, setCopied] = useState(false);

  const handleInstall = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    await navigator.clipboard.writeText(`clawhub install ${skill.name}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const fmt = (n: number) => n >= 1000 ? (n / 1000).toFixed(1) + "k" : String(n);

  const cfg = categoryConfig[skill.category] ?? categoryConfig["developer-tools"];
  const SkillIcon = (skill.icon && iconMap[skill.icon]) ? iconMap[skill.icon] : cfg.Icon;

  /* star rendering */
  const fullStars  = Math.floor(skill.rating);
  const hasHalf    = skill.rating - fullStars >= 0.5;

  return (
    <Link href={`/skills/${skill.id}`} className="block group outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-2xl">
      <article className="
        relative flex flex-col h-full rounded-2xl overflow-hidden
        border border-slate-200/80 dark:border-slate-800
        bg-white dark:bg-slate-900
        shadow-sm hover:shadow-xl dark:hover:shadow-slate-900
        transition-all duration-300 ease-out
        hover:-translate-y-1
      ">
        {/* ── Coloured top band ── */}
        <div className={`h-1.5 w-full bg-gradient-to-r ${cfg.gradient}`} />

        {/* ── Card body ── */}
        <div className="flex flex-col flex-1 p-5 gap-4">

          {/* Row 1: icon + category badge */}
          <div className="flex items-start justify-between">
            <div className={`
              w-12 h-12 rounded-xl flex items-center justify-center shrink-0
              bg-gradient-to-br ${cfg.gradient}
              shadow-md
            `}>
              <SkillIcon className="w-6 h-6 text-white" />
            </div>
            <span className={`
              inline-flex items-center gap-1 px-2.5 py-1 rounded-full
              text-[11px] font-semibold border
              ${cfg.badge}
            `}>
              <cfg.Icon className="w-3 h-3" />
              {categoryLabels[skill.category]}
            </span>
          </div>

          {/* Row 2: title + author */}
          <div>
            <h3 className="font-bold text-[15px] leading-snug text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
              {skill.displayName}
            </h3>
            <p className="text-[12px] text-slate-400 dark:text-slate-500 mt-0.5">
              by {skill.author}
            </p>
          </div>

          {/* Row 3: description */}
          <p className="text-[13px] text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2 flex-1">
            {skill.description}
          </p>

          {/* Row 4: tags */}
          <div className="flex flex-wrap gap-1.5">
            {skill.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Row 5: stats bar */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
            {/* Stars + installs */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < fullStars
                        ? "text-amber-400"
                        : i === fullStars && hasHalf
                          ? "text-amber-300"
                          : "text-slate-200 dark:text-slate-700"
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="ml-1 text-[12px] font-semibold text-slate-600 dark:text-slate-300">
                  {skill.rating}
                </span>
              </div>
              <span className="text-[11px] text-slate-400 flex items-center gap-1">
                <Download className="w-3 h-3" />
                {fmt(skill.installs)}
              </span>
            </div>

            {/* Version */}
            <span className="text-[11px] text-slate-400 dark:text-slate-500 font-mono">
              v{skill.version}
            </span>
          </div>
        </div>

        {/* ── Install button — slides up on hover ── */}
        <div className="
          overflow-hidden
          max-h-0 group-hover:max-h-14
          transition-all duration-300 ease-in-out
        ">
          <div className="px-5 pb-4">
            <button
              onClick={handleInstall}
              className={`
                w-full h-9 rounded-xl text-[13px] font-semibold
                flex items-center justify-center gap-2
                transition-all duration-200
                ${copied
                  ? "bg-emerald-500 text-white"
                  : `bg-gradient-to-r ${cfg.gradient} text-white hover:opacity-90 active:scale-[0.98]`
                }
              `}
            >
              {copied ? (
                <><Check className="w-4 h-4" />已复制安装命令</>
              ) : (
                <><Download className="w-4 h-4" />clawhub install {skill.name}</>
              )}
            </button>
          </div>
        </div>
      </article>
    </Link>
  );
}
