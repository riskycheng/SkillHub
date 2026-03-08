"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skill } from "@/lib/data";
import { 
  Download, 
  Star, 
  Copy, 
  Check, 
  ArrowLeft, 
  Terminal, 
  Calendar, 
  Tag,
  User,
  GitBranch,
  Sparkles,
  Zap,
  Code,
  Gamepad2,
  Bot,
  MessageCircle,
  Home
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";

interface SkillDetailProps {
  skill: Skill;
}

const categoryIcons: Record<string, React.ReactNode> = {
  productivity: <Zap className="w-4 h-4" />,
  "developer-tools": <Code className="w-4 h-4" />,
  entertainment: <Gamepad2 className="w-4 h-4" />,
  automation: <Bot className="w-4 h-4" />,
  communication: <MessageCircle className="w-4 h-4" />,
  "smart-home": <Home className="w-4 h-4" />,
};

export function SkillDetail({ skill }: SkillDetailProps) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"readme" | "examples">("readme");

  const handleInstall = async () => {
    const command = `clawhub install ${skill.name}`;
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatInstalls = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "k";
    }
    return num.toString();
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("zh-CN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative">
        <header className="border-b border-slate-800/50 backdrop-blur-xl bg-slate-950/80 sticky top-16 z-40">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
                <ArrowLeft className="w-4 h-4 mr-2" />
                返回首页
              </Button>
            </Link>
          </div>
        </header>

        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-900/20 via-slate-950 to-slate-950" />
          
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-2 mb-6">
                <Badge className="bg-indigo-500/20 text-indigo-300 border-indigo-500/30 gap-1">
                  {categoryIcons[skill.category]}
                  {skill.categoryLabel}
                </Badge>
                <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                  v{skill.version}
                </Badge>
              </div>

              <div className="flex flex-col md:flex-row md:items-start gap-8">
                <div className="shrink-0">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 flex items-center justify-center text-white font-bold text-4xl md:text-5xl shadow-2xl shadow-indigo-500/25">
                    {skill.displayName.charAt(0)}
                  </div>
                </div>

                <div className="flex-1">
                  <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                    {skill.displayName}
                  </h1>
                  
                  <p className="text-lg text-slate-400 mb-6 leading-relaxed">{skill.description}</p>

                  <div className="flex flex-wrap items-center gap-6 text-sm mb-8">
                    <div className="flex items-center gap-2 text-slate-300">
                      <User className="w-4 h-4 text-indigo-400" />
                      <span>@{skill.author}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-300">
                      <Download className="w-4 h-4 text-cyan-400" />
                      <span>{formatInstalls(skill.installs)} 安装</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-300">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      <span>{skill.rating}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <Calendar className="w-4 h-4" />
                      <span>更新于 {formatDate(skill.updatedAt)}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {skill.tags.map((tag) => (
                      <Badge 
                        key={tag}
                        variant="outline" 
                        className="border-slate-700 text-slate-400 hover:bg-slate-800"
                      >
                        <Tag className="w-3 h-3 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <Card className="bg-slate-900/50 border-slate-800 overflow-hidden">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Terminal className="w-5 h-5 text-green-400" />
                          <code className="text-green-400 font-mono text-lg">
                            clawhub install {skill.name}
                          </code>
                        </div>
                        <Button
                          onClick={handleInstall}
                          className={copied 
                            ? "bg-green-600 hover:bg-green-700" 
                            : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500"
                          }
                        >
                          {copied ? (
                            <>
                              <Check className="w-4 h-4 mr-2" />
                              已复制
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4 mr-2" />
                              复制命令
                            </>
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="flex gap-4 mb-8 border-b border-slate-800">
                <button
                  onClick={() => setActiveTab("readme")}
                  className={`pb-4 text-sm font-medium transition-colors relative ${
                    activeTab === "readme" 
                      ? "text-indigo-400" 
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    文档
                  </span>
                  {activeTab === "readme" && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab("examples")}
                  className={`pb-4 text-sm font-medium transition-colors relative ${
                    activeTab === "examples" 
                      ? "text-indigo-400" 
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Terminal className="w-4 h-4" />
                    使用示例
                  </span>
                  {activeTab === "examples" && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500" />
                  )}
                </button>
              </div>

              <div className="space-y-6">
                {activeTab === "readme" ? (
                  <div className="space-y-6">
                    {skill.readme ? (
                      <div className="bg-slate-900/30 rounded-xl p-6 border border-slate-800">
                        <pre className="whitespace-pre-wrap text-slate-300 font-mono text-sm leading-relaxed">
                          {skill.readme}
                        </pre>
                      </div>
                    ) : (
                      <p className="text-slate-400">暂无详细文档</p>
                    )}

                    {skill.requirements && skill.requirements.length > 0 && (
                      <div className="mt-8">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                          <GitBranch className="w-5 h-5 text-cyan-400" />
                          系统要求
                        </h3>
                        <ul className="space-y-2">
                          {skill.requirements.map((req, idx) => (
                            <li 
                              key={idx} 
                              className="flex items-center gap-3 text-slate-300 bg-slate-900/30 rounded-lg px-4 py-3 border border-slate-800"
                            >
                              <span className="w-2 h-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {skill.examples && skill.examples.length > 0 ? (
                      skill.examples.map((example, idx) => (
                        <Card 
                          key={idx} 
                          className="bg-slate-900/30 border-slate-800 hover:border-indigo-500/50 transition-colors group"
                        >
                          <CardContent className="p-4 flex items-start gap-3">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center shrink-0 group-hover:from-indigo-500/30 group-hover:to-purple-500/30 transition-colors">
                              <Terminal className="w-4 h-4 text-indigo-400" />
                            </div>
                            <p className="text-slate-300 pt-1.5">{example}</p>
                          </CardContent>
                        </Card>
                      ))
                    ) : (
                      <p className="text-slate-400">暂无使用示例</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-slate-800/50 py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-slate-500 text-sm">
                Skill 由 {skill.author} 开发维护 · 通过 clawhub 安装和管理
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
