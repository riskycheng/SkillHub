"use client";

import {
  Terminal, Cpu, Globe, Shield, Zap, Layers,
  MessageCircle, Radio, Copy, ArrowRight, Github,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const features = [
  { icon: Terminal, title: "本地运行",   color: "from-indigo-500 to-violet-600", description: "AI 完全在你的设备上运行，数据不会离开你的机器，保护隐私安全。" },
  { icon: Layers,   title: "模块化扩展", color: "from-purple-500 to-pink-500",   description: "通过 Skills 系统，你可以为 AI 添加任何功能 - 从 GitHub 管理到智能家居控制。" },
  { icon: Globe,    title: "多平台连接", color: "from-blue-500 to-cyan-500",     description: "连接 Telegram、飞书、Discord 等多个平台，让 AI 无处不在。" },
  { icon: Shield,   title: "开源透明",   color: "from-emerald-500 to-teal-500",  description: "完全开源的代码，你可以查看、修改和贡献代码。" },
  { icon: Zap,      title: "快速响应",   color: "from-amber-500 to-orange-500",  description: "本地运行的 AI 响应速度快，无需等待云端处理。" },
  { icon: Cpu,      title: "多模型支持", color: "from-rose-500 to-pink-500",     description: "支持多种 AI 模型，根据需求选择最适合的模型。" },
];

const platforms = [
  { name: "Telegram", desc: "通过 Bot 使用",  icon: Radio,          color: "from-blue-500 to-cyan-500"     },
  { name: "飞书",      desc: "企业协作",       icon: MessageCircle,  color: "from-blue-600 to-indigo-500"   },
  { name: "Discord",  desc: "社区互动",       icon: MessageCircle,  color: "from-indigo-500 to-purple-500" },
  { name: "iMessage", desc: "Apple 生态",    icon: MessageCircle,  color: "from-green-500 to-teal-500"    },
  { name: "WhatsApp", desc: "即时通讯",       icon: MessageCircle,  color: "from-green-600 to-emerald-500" },
  { name: "Slack",    desc: "团队协作",       icon: MessageCircle,  color: "from-purple-500 to-pink-500"   },
];

const installSteps = [
  { step: 1, title: "安装 OpenClaw CLI",    command: "npm install -g openclaw",  description: "全局安装 OpenClaw 命令行工具"       },
  { step: 2, title: "初始化配置",            command: "openclaw setup",           description: "运行初始化向导，配置工作目录和基础设置" },
  { step: 3, title: "安装 ClawHub CLI",     command: "npm install -g clawhub",   description: "安装 Skill 管理工具"               },
  { step: 4, title: "安装你的第一个 Skill", command: "clawhub install github",   description: "从 SkillHub 安装 GitHub Skill"    },
];

function CopyButton({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => { navigator.clipboard.writeText(command); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
      className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${copied ? "text-green-400" : "text-slate-400 hover:text-white hover:bg-slate-700"}`}
    >
      <Copy className="w-4 h-4" />
    </button>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 pt-32 pb-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px]" />
        <div className="absolute top-0 left-1/4 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-pink-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 text-white/90 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide mb-6">
            <Terminal className="w-3.5 h-3.5" />
            什么是 OpenClaw？
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-5 tracking-tight">
            本地 AI 助手平台
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
            OpenClaw 是一个开源的 AI 助手平台，让你能够在自己的设备上运行 AI，
            并通过 Skills 扩展其能力。你的数据，你的控制。
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="#install">
              <button className="h-11 px-7 rounded-xl bg-white text-indigo-600 font-semibold text-sm hover:bg-white/90 transition-colors flex items-center gap-2 shadow-lg">
                快速开始
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
            <a href="https://github.com/openclaw/openclaw" target="_blank" rel="noopener noreferrer">
              <button className="h-11 px-7 rounded-xl bg-white/10 border border-white/25 text-white font-semibold text-sm hover:bg-white/20 transition-colors flex items-center gap-2 backdrop-blur">
                <Github className="w-4 h-4" />
                GitHub 仓库
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">核心特性</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm">
              OpenClaw 提供了一套完整的工具，让你能够轻松构建和扩展自己的 AI 助手
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {features.map((f, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 shadow-md`}>
                  <f.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-[15px] font-semibold text-slate-900 dark:text-white mb-1.5">{f.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Platforms ── */}
      <section className="py-16 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">支持的平台</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm">
              连接你常用的通讯平台，让 AI 助手随时为你服务
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {platforms.map((p) => (
              <div
                key={p.name}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex items-center gap-4 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors"
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center shadow-md shrink-0`}>
                  <p.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-slate-900 dark:text-white">{p.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Install Guide ── */}
      <section id="install" className="py-16 border-t border-slate-100 dark:border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">快速开始</h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm">按照以下步骤安装 OpenClaw 并开始使用</p>
            </div>
            <div className="space-y-4">
              {installSteps.map((item) => (
                <div key={item.step} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
                  <div className="flex items-stretch">
                    <div className="w-14 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0">
                      <span className="text-lg font-bold text-white">{item.step}</span>
                    </div>
                    <div className="flex-1 p-5">
                      <p className="font-semibold text-sm text-slate-900 dark:text-white mb-1">{item.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">{item.description}</p>
                      <div className="bg-slate-950 rounded-xl px-4 py-2.5 flex items-center justify-between">
                        <code className="text-green-400 font-mono text-sm">{item.command}</code>
                        <CopyButton command={item.command} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-10 rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-px">
              <div className="rounded-2xl bg-white dark:bg-slate-900 p-6 flex flex-col sm:flex-row items-center gap-5">
                <div className="flex-1 text-center sm:text-left">
                  <p className="font-semibold text-slate-900 dark:text-white mb-1">准备好探索 Skills 了吗？</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">浏览 SkillHub，发现社区分享的 Skills，一键安装即刻使用。</p>
                </div>
                <Link href="/skills" className="shrink-0">
                  <button className="h-10 px-6 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2">
                    浏览 Skills <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
