"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Upload, Send, Github, FileText, Code,
  CheckCircle, ArrowRight, Terminal,
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";

const categories = [
  { id: "productivity",    label: "生产力" },
  { id: "developer-tools", label: "开发者工具" },
  { id: "entertainment",   label: "娱乐" },
  { id: "automation",      label: "自动化" },
  { id: "communication",   label: "通讯" },
  { id: "smart-home",      label: "智能家居" },
];

const requirements = [
  "Skill 必须是原创或你有权分享",
  "包含完整的 SKILL.md 文档",
  "提供清晰的使用示例",
  "代码质量良好，无明显 bug",
  "遵守社区行为准则",
];

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">{label}</label>
      {children}
      {hint && <p className="text-xs text-slate-400 mt-1">{hint}</p>}
    </div>
  );
}

function Section({ icon: Icon, color, title, children }: {
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-100 dark:border-slate-800">
        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center`}>
          <Icon className="w-4 h-4 text-white" />
        </div>
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{title}</h3>
      </div>
      <div className="p-5 space-y-4">{children}</div>
    </div>
  );
}

export default function SubmitPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  /* ── Success state ── */
  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-sm w-full text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mx-auto mb-6 shadow-xl">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">提交成功！</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
            感谢你的贡献！我们会在 3–5 个工作日内审核你的 Skill。
          </p>
          <div className="flex flex-col gap-3">
            <Link href="/skills">
              <button className="w-full h-11 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-sm hover:opacity-90 transition-opacity">
                浏览 Skills
              </button>
            </Link>
            <button
              onClick={() => setSubmitted(false)}
              className="w-full h-11 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold text-sm hover:border-indigo-400 transition-colors"
            >
              继续提交
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ── Main form ── */
  return (
    <div className="min-h-screen bg-background">

      {/* ── Hero — matches Skills detail style ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 pt-32 pb-16">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px]" />
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 text-white/90 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide mb-6">
            <Upload className="w-3.5 h-3.5" />
            提交 Skill
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-4 tracking-tight">
            分享你的 Skill
          </h1>
          <p className="text-lg text-white/80 max-w-xl mx-auto">
            将你的 Skill 提交到 SkillHub，让社区中的其他用户也能受益
          </p>
        </div>
      </section>

      {/* ── Body ── */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">

          {/* ── Form (2 cols) ── */}
          <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-5">

            <Section icon={FileText} color="from-indigo-500 to-violet-600" title="基本信息">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Skill 名称">
                  <Input placeholder="例如：github" required className="rounded-xl" />
                </Field>
                <Field label="显示名称">
                  <Input placeholder="例如：GitHub" required className="rounded-xl" />
                </Field>
              </div>
              <Field label="简短描述">
                <Input placeholder="一句话描述这个 Skill 的功能" required className="rounded-xl" />
              </Field>
              <Field label="分类">
                <div className="flex flex-wrap gap-2 pt-0.5">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                        selectedCategory === cat.id
                          ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                          : "bg-transparent text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-indigo-400 hover:text-indigo-600"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </Field>
            </Section>

            <Section icon={Code} color="from-purple-500 to-pink-500" title="代码仓库">
              <Field label="GitHub 仓库链接" hint="仓库需要包含完整的 SKILL.md 和必要的资源文件">
                <Input placeholder="https://github.com/username/skill-name" required className="rounded-xl" />
              </Field>
            </Section>

            <Section icon={Terminal} color="from-emerald-500 to-teal-500" title="详细说明">
              <Field label="使用说明">
                <Textarea placeholder="详细描述如何使用这个 Skill..." rows={4} required className="rounded-xl resize-none" />
              </Field>
              <Field label="使用示例">
                <Textarea placeholder="提供一些使用示例..." rows={3} className="rounded-xl resize-none" />
              </Field>
            </Section>

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 h-11 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                提交审核
              </button>
              <button
                type="button"
                className="h-11 px-5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition-colors"
              >
                保存草稿
              </button>
            </div>
          </form>

          {/* ── Sidebar (1 col) ── */}
          <div className="space-y-5">

            {/* Requirements */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">提交要求</h3>
              <ul className="space-y-3">
                {requirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                    {req}
                  </li>
                ))}
              </ul>
            </div>

            {/* Help */}
            <div className="rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-px">
              <div className="rounded-2xl bg-white dark:bg-slate-900 p-5">
                <p className="font-semibold text-sm text-slate-900 dark:text-white mb-1.5">需要帮助？</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
                  查看我们的 Skill 开发文档，了解如何创建高质量的 Skills
                </p>
                <Link href="/docs">
                  <button className="w-full h-9 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-indigo-400 hover:text-indigo-600 transition-colors flex items-center justify-center gap-1.5">
                    查看文档 <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </Link>
              </div>
            </div>

            {/* GitHub */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 dark:bg-slate-800 flex items-center justify-center">
                  <Github className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">开源贡献</p>
                  <p className="text-xs text-slate-400">欢迎 PR 和 Issue</p>
                </div>
              </div>
              <a
                href="https://github.com/openclaw/openclaw"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
              >
                访问 GitHub 仓库 →
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
