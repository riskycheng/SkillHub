"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Book,
  Code,
  Terminal,
  Layers,
  ArrowRight,
  ExternalLink,
  FileText,
  Zap
} from "lucide-react";
import Link from "next/link";

const docSections = [
  {
    icon: Book,
    title: "入门指南",
    description: "了解 OpenClaw 的基础概念和快速上手指南",
    href: "#",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Terminal,
    title: "CLI 文档",
    description: "完整的命令行工具使用说明和参考",
    href: "#",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Layers,
    title: "Skill 开发",
    description: "学习如何创建和发布自己的 Skills",
    href: "#",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Code,
    title: "API 参考",
    description: "OpenClaw API 的详细文档和示例",
    href: "#",
    color: "from-orange-500 to-red-500",
  },
];

const quickLinks = [
  { title: "安装指南", href: "/about#install" },
  { title: "Skill Hub", href: "/" },
  { title: "GitHub 仓库", href: "https://github.com/openclaw/openclaw" },
  { title: "社区论坛", href: "#" },
  { title: "常见问题", href: "#" },
  { title: "更新日志", href: "#" },
];

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 py-24 lg:py-40">
        {/* Background */}
        <div className="absolute inset-0 opacity-50">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-200/40 via-transparent to-transparent dark:from-indigo-900/20" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-purple-200/40 via-transparent to-transparent dark:from-purple-900/20" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:32px_32px]" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-5xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white dark:bg-slate-900/80 shadow-sm border border-indigo-100 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 px-5 py-2.5 rounded-full text-sm font-semibold mb-10">
              <FileText className="w-4 h-4" />
              文档中心
            </div>

            {/* Title */}
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">
              学习使用 OpenClaw
            </h1>

            <p className="text-xl sm:text-2xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              全面的文档帮助你快速上手 OpenClaw，从入门到精通
            </p>
          </div>
        </div>
      </section>

      {/* Doc Sections */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {docSections.map((section) => (
              <Card
                key={section.title}
                className="group border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 transition-all cursor-pointer"
              >
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${section.color} flex items-center justify-center mb-4 shadow-lg group-hover:shadow-xl transition-shadow`}>
                    <section.icon className="w-6 h-6 text-white" />
                  </div>

                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">{section.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">{section.description}</p>

                  <div className="flex items-center text-indigo-600 dark:text-indigo-400 text-sm font-medium">
                    了解更多
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-20 bg-slate-50/50 dark:bg-slate-900/30 border-y border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 text-center">快速链接</h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {quickLinks.map((link) => (
                <Link key={link.title} href={link.href}>
                  <Card className="border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 transition-colors group">
                    <CardContent className="p-4 flex items-center justify-between">
                      <span className="font-medium text-slate-900 dark:text-white">{link.title}</span>
                      <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 transition-colors" />
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <Zap className="w-12 h-12 text-indigo-500 mx-auto mb-6" />

            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              准备好开始了吗？
            </h2>

            <p className="text-slate-600 dark:text-slate-400 mb-8">
              浏览 SkillHub 发现更多可能，或开始创建你自己的 Skills
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <Button size="lg" className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white gap-2">
                  浏览 Skills
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/submit">
                <Button size="lg" variant="outline">
                  提交 Skill
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
