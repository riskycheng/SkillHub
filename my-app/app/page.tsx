import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  ArrowRight,
  Download,
  Terminal,
  Globe,
  Zap,
  Github,
  Monitor,
  Apple,
  AppWindow
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 dark:from-indigo-900 dark:via-purple-900 dark:to-pink-900">
        <div className="absolute inset-0 bg-grid-white/[0.05]" />
        <div className="container mx-auto px-4 py-24 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              OpenClaw
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              本地 AI 助手平台 — 让你的 AI 拥有实际操作能力
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/skills">
                <Button size="lg" variant="secondary" className="gap-2 text-lg px-8">
                  浏览 Skills
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="https://github.com/openclaw/openclaw" target="_blank">
                <Button size="lg" variant="outline" className="gap-2 text-lg px-8 bg-white/10 border-white/30 text-white hover:bg-white/20">
                  <Github className="w-5 h-5" />
                  GitHub
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="hsl(var(--background))"/>
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">为什么选择 OpenClaw？</h2>
            <p className="text-xl text-muted-foreground">
              强大的本地 AI 助手平台，让你的 AI 真正发挥作用
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">跨平台支持</h3>
                <p className="text-muted-foreground">
                  macOS、Windows、Linux 全支持，一处配置处处运行
                </p>
              </CardContent>
            </Card>

            <Card className="border-slate-200 dark:border-slate-800">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Skills 生态</h3>
                <p className="text-muted-foreground">
                  丰富的技能库，邮件、日历、GitHub、智能家居一网打尽
                </p>
              </CardContent>
            </Card>

            <Card className="border-slate-200 dark:border-slate-800">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-4">
                  <Monitor className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">本地优先</h3>
                <p className="text-muted-foreground">
                  数据本地处理，隐私安全，支持离线使用
                </p>
              </CardContent>
            </Card>

            <Card className="border-slate-200 dark:border-slate-800">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mx-auto mb-4">
                  <Terminal className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">开源免费</h3>
                <p className="text-muted-foreground">
                  完全开源，社区驱动，持续更新迭代
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Installation Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">快速开始</h2>
            <p className="text-xl text-muted-foreground">
              三种安装方式，选择最适合你的
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                    <Terminal className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <h3 className="text-xl font-semibold">npm 安装</h3>
                </div>
                <pre className="bg-slate-900 text-slate-100 rounded-lg p-4 text-sm overflow-x-auto">
                  <code>npm install -g openclaw</code>
                </pre>
              </CardContent>
            </Card>

            <Card className="border-slate-200 dark:border-slate-800">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                    <Download className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h3 className="text-xl font-semibold">OpenClawClient</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-3">
                  便携式安装程序，一键安装
                </p>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full gap-2">
                    <Apple className="w-4 h-4" />
                    macOS
                  </Button>
                  <Button variant="outline" size="sm" className="w-full gap-2">
                    <AppWindow className="w-4 h-4" />
                    Windows
                  </Button>
                  <Button variant="outline" size="sm" className="w-full gap-2">
                    <Monitor className="w-4 h-4" />
                    Linux
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200 dark:border-slate-800">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                    <Github className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="text-xl font-semibold">源码安装</h3>
                </div>
                <pre className="bg-slate-900 text-slate-100 rounded-lg p-4 text-sm overflow-x-auto">
                  <code>git clone https://github.com/openclaw/openclaw.git{"\n"}cd openclaw {"&&"} npm install</code>
                </pre>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">准备好开始了吗？</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            加入 OpenClaw 社区，体验本地 AI 助手的无限可能
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/skills">
              <Button size="lg" className="gap-2 px-8">
                浏览 Skills
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/docs">
              <Button size="lg" variant="outline" className="gap-2 px-8">
                查看文档
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
