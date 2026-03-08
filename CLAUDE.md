# SkillHub Project Documentation

## Project Overview
SkillHub is a public website for discovering and sharing OpenClaw Skills.

## Location
/Users/jiancheng/Projects/PCProjects/SkillsPool/AgentSkillsInvestigation/my-app

## Tech Stack
- Next.js 14 + TypeScript
- Tailwind CSS
- shadcn/ui components
- Lucide React icons

## Project Structure
```
my-app/
├── app/
│   ├── page.tsx              # Home page with hero, search, skill grid
│   ├── layout.tsx            # Root layout with fonts
│   ├── globals.css           # Global styles (dark theme)
│   └── skills/[id]/
│       └── page.tsx          # Dynamic skill detail page
├── components/
│   ├── skill-card.tsx        # Skill card component with preview button
│   ├── skill-detail.tsx      # Full skill detail view
│   ├── skill-preview-modal.tsx # Quick preview modal (dialog)
│   ├── navbar.tsx            # Navigation bar
│   └── ui/                   # shadcn/ui components
├── lib/
│   ├── data.ts               # Skill data (12 skills)
│   └── utils.ts              # Utility functions
├── public/                   # Static assets
└── next.config.mjs
```

## Features Implemented
1. ✅ Home page with hero, search, categories
2. ✅ Skill cards with gradient icons, stats, tags
3. ✅ One-click install (copies: clawhub install <skill-name>)
4. ✅ Category filtering
5. ✅ Search functionality
6. ✅ Quick preview modal (eye icon on cards)
7. ✅ Skill detail pages (/skills/[id])
8. ✅ Dark theme with tech-focused design
9. ✅ OpenClaw intro section with setup guide
10. ✅ Platform connections (Telegram, Feishu, Discord, iMessage)

## Data Structure (lib/data.ts)
```typescript
interface Skill {
  id: string;
  name: string;              // For clawhub install
  displayName: string;       // Shown in UI
  description: string;
  author: string;
  authorAvatar: string;
  category: string;
  categoryLabel: string;
  tags: string[];
  installs: number;
  rating: number;
  version: string;
  updatedAt: string;
  readme?: string;           // Markdown content (escaped)
  examples?: string[];       // Usage examples
  requirements?: string[];   // System requirements
}
```

## Categories
- productivity (生产力)
- developer-tools (开发者工具)
- entertainment (娱乐)
- automation (自动化)
- communication (通讯)
- smart-home (智能家居)

## Commands
```bash
# Development
cd /Users/jiancheng/Projects/PCProjects/SkillsPool/AgentSkillsInvestigation/my-app
npm run dev          # Start dev server (localhost:3001)
npm run build        # Build for production

# Deploy to production (one command)
./deploy.sh

# Adding shadcn components
npx shadcn add <component-name>
```

## Important Notes
1. Pages use light/dark adaptive theme (CSS variables in globals.css)
2. Gradient accents: indigo-500 → purple-500 → pink-500
3. Skill data uses escaped newlines (\\n) not template literals
4. SSR mode (not static export) — requires Node.js server
5. 12 skills with full data included
6. Per-category accent colors defined in flip-skill-card.tsx and skills/[id]/page.tsx

## Implemented Pages
- ✅ / — Home page with hero, search, skill grid
- ✅ /skills — Skills market with search + category filter
- ✅ /skills/[id] — Skill detail page (dynamic, SSR)
- ✅ /about — OpenClaw intro, features, platforms, install guide
- ✅ /submit — Skill submission form
- ✅ /docs — Documentation page

## TODO / Next Steps
- [ ] Add skill rating/review system
- [ ] Add sorting options (popular, newest, rating)
- [ ] Implement real backend API
- [ ] Add user authentication

## Design System
- Background: bg-background (CSS var, light/dark adaptive)
- Cards: rounded-2xl border bg-white dark:bg-slate-900
- Hero banners: vivid gradient from-indigo-600 via-purple-600 to-pink-500
- Primary gradient: indigo-600 → purple-600
- Per-category colors: amber(productivity), indigo(dev-tools), pink(entertainment),
  cyan(automation), blue(communication), emerald(smart-home)
- Border radius: rounded-2xl (cards), rounded-xl (buttons/inputs)
- Navbar: fixed h-16, transparent over hero (white text), solid bg when scrolled

## Production Server
- **URL**: https://deepsky.sh.cn
- **Server**: OpenCloudOS 9.4 (RHEL-based), VM-0-7
- **SSH access**:
  - User `jian`: `ssh -i ~/.ssh/deepsky jian@deepsky.sh.cn`
  - User `root`: `ssh -i ~/.ssh/deepsky root@deepsky.sh.cn`
  - SSH key: `~/.ssh/deepsky` (ed25519, already authorized on server)
  - SSH config alias: `ssh deepsky` (connects as jian)
- **App location**: `/home/jian/skillhub`
- **Node.js**: `/home/jian/.local/node/bin/` (not in system PATH, must export)
- **Process manager**: PM2, app name `skillhub`, port 3000
- **Web server**: Nginx 1.26.3, reverse proxy :80/:443 → :3000
- **SSL**: Let's Encrypt via Certbot (auto-renews)
- **Nginx config**: `/etc/nginx/conf.d/skillhub.conf`

## Deploy Workflow
The `deploy.sh` script handles everything automatically:
1. `npm run build` — builds Next.js locally
2. `rsync` — syncs `.next`, `package.json`, `next.config.mjs` to server
3. `npm install --omit=dev` — installs production deps on server
4. `pm2 reload skillhub` — zero-downtime restart

```bash
# One-time SSH key setup (already done)
ssh-keygen -t ed25519 -f ~/.ssh/deepsky -C "skillhub-deploy" -N ""
ssh-copy-id -i ~/.ssh/deepsky.pub jian@deepsky.sh.cn

# Every deployment
cd /Users/jiancheng/Projects/PCProjects/SkillsPool/AgentSkillsInvestigation/my-app
./deploy.sh
```

## Server Operations
```bash
# Logs
ssh deepsky 'pm2 logs skillhub'

# Status
ssh deepsky 'pm2 status'

# Restart app
ssh deepsky 'pm2 restart skillhub'

# Nginx
ssh -i ~/.ssh/deepsky root@deepsky.sh.cn 'systemctl reload nginx'
ssh -i ~/.ssh/deepsky root@deepsky.sh.cn 'nginx -t'

# Renew SSL (auto, but manual if needed)
ssh -i ~/.ssh/deepsky root@deepsky.sh.cn 'certbot renew'
```
