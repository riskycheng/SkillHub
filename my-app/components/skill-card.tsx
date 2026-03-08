"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skill } from "@/lib/data";
import { Download, Star, Check, Eye } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

interface SkillCardProps {
  skill: Skill;
  onPreview?: (skill: Skill) => void;
}

export function SkillCard({ skill, onPreview }: SkillCardProps) {
  const [copied, setCopied] = useState(false);

  const handleInstall = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const command = `clawhub install ${skill.name}`;
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePreview = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onPreview?.(skill);
  };

  const formatInstalls = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "k";
    }
    return num.toString();
  };

  return (
    <Link href={`/skills/${skill.id}`}>
      <Card className="group h-full hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 bg-white dark:bg-slate-900/50 backdrop-blur-sm overflow-hidden cursor-pointer">
        {/* Glow effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/0 via-purple-500/0 to-cyan-500/0 group-hover:from-indigo-500/5 group-hover:via-purple-500/5 group-hover:to-cyan-500/5 transition-all duration-500 opacity-0 group-hover:opacity-100 pointer-events-none" />
        
        <CardHeader className="pb-3 relative">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-shadow">
                {skill.displayName.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-lg group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {skill.displayName}
                </h3>
                <p className="text-xs text-muted-foreground">@{skill.author}</p>
              </div>
            </div>
            <Badge 
              variant="secondary" 
              className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
            >
              {skill.categoryLabel}
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4 relative">
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {skill.description}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {skill.tags.slice(0, 3).map((tag) => (
              <Badge 
                key={tag} 
                variant="outline" 
                className="text-xs border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
              >
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Download className="w-4 h-4" />
                <span>{formatInstalls(skill.installs)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>{skill.rating}</span>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="ghost"
                onClick={handlePreview}
                className="h-8 px-2 text-muted-foreground hover:text-indigo-600"
              >
                <Eye className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                onClick={handleInstall}
                className={copied 
                  ? "bg-green-600 hover:bg-green-700 h-8" 
                  : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 h-8"
                }
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 mr-1" />
                    <span className="text-xs">已复制</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5 mr-1" />
                    <span className="text-xs">安装</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
