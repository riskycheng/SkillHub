"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skill } from "@/lib/data";
import { Download, Star, Copy, Check, ExternalLink, Terminal } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

interface SkillPreviewModalProps {
  skill: Skill | null;
  isOpen: boolean;
  onClose: () => void;
}

export function SkillPreviewModal({ skill, isOpen, onClose }: SkillPreviewModalProps) {
  const [copied, setCopied] = useState(false);

  if (!skill) return null;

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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[85vh] p-0 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white border-slate-700">
        {/* Header with gradient */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 via-purple-600/20 to-cyan-600/20" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          
          <DialogHeader className="relative p-6 pb-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-indigo-500/25">
                  {skill.displayName.charAt(0)}
                </div>
                <div>
                  <DialogTitle className="text-2xl font-bold text-white mb-1">
                    {skill.displayName}
                  </DialogTitle>
                  <p className="text-slate-400">@{skill.author}</p>
                </div>
              </div>
              <Badge className="bg-indigo-500/20 text-indigo-300 border-indigo-500/30">
                {skill.categoryLabel}
              </Badge>
            </div>
          </DialogHeader>
        </div>

        <ScrollArea className="max-h-[calc(85vh-200px)]">
          <div className="p-6 pt-2 space-y-6">
            {/* Stats */}
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2 text-slate-300">
                <Download className="w-4 h-4" />
                <span>{formatInstalls(skill.installs)} 安装</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span>{skill.rating}</span>
              </div>
              <div className="text-slate-400">
                版本 {skill.version}
              </div>
            </div>

            {/* Description */}
            <div>
              <h4 className="text-sm font-semibold text-slate-300 mb-2 uppercase tracking-wider">描述</h4>
              <p className="text-slate-200 leading-relaxed">{skill.description}</p>
            </div>

            {/* Tags */}
            <div>
              <h4 className="text-sm font-semibold text-slate-300 mb-2 uppercase tracking-wider">标签</h4>
              <div className="flex flex-wrap gap-2">
                {skill.tags.map((tag) => (
                  <Badge 
                    key={tag} 
                    variant="outline" 
                    className="border-slate-600 text-slate-300 hover:bg-slate-800"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Examples */}
            {skill.examples && skill.examples.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-slate-300 mb-2 uppercase tracking-wider">使用示例</h4>
                <ul className="space-y-2">
                  {skill.examples.slice(0, 3).map((example, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-300">
                      <Terminal className="w-4 h-4 mt-1 text-indigo-400 shrink-0" />
                      <span className="text-sm">{example}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Requirements */}
            {skill.requirements && skill.requirements.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-slate-300 mb-2 uppercase tracking-wider">要求</h4>
                <ul className="space-y-1">
                  {skill.requirements.map((req, idx) => (
                    <li key={idx} className="text-sm text-slate-400 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Install Command */}
            <div className="bg-slate-950/50 rounded-lg p-4 border border-slate-700">
              <h4 className="text-sm font-semibold text-slate-300 mb-2 uppercase tracking-wider">安装命令</h4>
              <div className="flex items-center justify-between bg-slate-900 rounded px-3 py-2 font-mono text-sm">
                <code className="text-green-400">clawhub install {skill.name}</code>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleInstall}
                  className="h-8 text-slate-400 hover:text-white"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
            </div>
          </div>
        </ScrollArea>

        {/* Footer Actions */}
        <div className="p-6 pt-4 border-t border-slate-700 flex gap-3">
          <Button 
            className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white"
            onClick={handleInstall}
          >
            {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
            {copied ? "已复制" : "复制安装命令"}
          </Button>
          <Link href={`/skills/${skill.id}`} className="flex-1">
            <Button variant="outline" className="w-full border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white">
              <ExternalLink className="w-4 h-4 mr-2" />
              查看详情
            </Button>
          </Link>
        </div>
      </DialogContent>
    </Dialog>
  );
}
