"use client";


import { Moon, Sun, Menu, X, Zap, Github } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/",       label: "首页"   },
  { href: "/skills", label: "Skills" },
  { href: "/about",  label: "关于"   },
  { href: "/submit", label: "提交"   },
] as const;

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDarkMode = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  // Nav links are white when floating over gradient hero, themed when scrolled
  const floating = !scrolled;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* ── Logo ── */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-md transition-all duration-300 ${
              floating
                ? "bg-white/20 backdrop-blur border border-white/30 group-hover:bg-white/30"
                : "bg-gradient-to-br from-indigo-500 to-purple-600 group-hover:opacity-90"
            }`}>
              <Zap className={`w-4 h-4 ${floating ? "text-white" : "text-white"}`} />
            </div>
            <span className={`font-bold text-[15px] tracking-tight transition-colors duration-300 ${
              floating ? "text-white" : "text-foreground"
            }`}>
              SkillHub
            </span>
            <span className={`hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-semibold tracking-wide border transition-colors duration-300 ${
              floating
                ? "bg-white/15 text-white border-white/25"
                : "bg-primary/10 text-primary border-primary/20"
            }`}>
              BETA
            </span>
          </Link>

          {/* ── Desktop Nav — centred ── */}
          <div className="hidden md:flex items-center gap-0.5 absolute left-1/2 -translate-x-1/2">
            {NAV_LINKS.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    floating
                      ? active
                        ? "text-white"
                        : "text-white/70 hover:text-white hover:bg-white/10"
                      : active
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  {label}
                  {/* active underline */}
                  {active && (
                    <span className={`absolute bottom-1 left-4 right-4 h-0.5 rounded-full ${
                      floating
                        ? "bg-white"
                        : "bg-gradient-to-r from-indigo-500 to-purple-500"
                    }`} />
                  )}
                </Link>
              );
            })}
          </div>

          {/* ── Right actions ── */}
          <div className="flex items-center gap-1 shrink-0">
            {/* Theme toggle */}
            <button
              onClick={toggleDarkMode}
              aria-label={isDark ? "切换到亮色模式" : "切换到暗色模式"}
              className={`h-8 w-8 rounded-lg flex items-center justify-center transition-all duration-200 ${
                floating
                  ? "text-white/70 hover:text-white hover:bg-white/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* GitHub */}
            <a
              href="https://github.com/openclaw/openclaw"
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:flex h-8 w-8 rounded-lg items-center justify-center transition-all duration-200 ${
                floating
                  ? "text-white/70 hover:text-white hover:bg-white/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>

            {/* CTA */}
            <Link href="/submit" className="hidden sm:block ml-1">
              <button className={`h-8 px-4 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 ${
                floating
                  ? "bg-white/15 text-white border border-white/25 hover:bg-white/25 backdrop-blur"
                  : "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-500 hover:to-purple-500 shadow-sm"
              }`}>
                提交 Skill
              </button>
            </Link>

            {/* Mobile hamburger */}
            <button
              className={`md:hidden h-8 w-8 rounded-lg flex items-center justify-center transition-all duration-200 ${
                floating
                  ? "text-white/70 hover:text-white hover:bg-white/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* ── Mobile Menu ── */}
        {isMobileMenuOpen && (
          <div className={`md:hidden border-t py-3 ${
            floating
              ? "border-white/20 bg-indigo-900/80 backdrop-blur-xl"
              : "border-border bg-background/95 backdrop-blur-xl"
          }`}>
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map(({ href, label }) => {
                const active = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                      floating
                        ? active
                          ? "text-white bg-white/15"
                          : "text-white/70 hover:text-white hover:bg-white/10"
                        : active
                          ? "text-foreground bg-secondary"
                          : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
