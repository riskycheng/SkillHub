export type SkillCategory =
  | "productivity"
  | "developer-tools"
  | "entertainment"
  | "automation"
  | "communication"
  | "smart-home";

export const categoryLabels: Record<SkillCategory, string> = {
  productivity: "生产力",
  "developer-tools": "开发者工具",
  entertainment: "娱乐",
  automation: "自动化",
  communication: "通讯",
  "smart-home": "智能家居",
};

export interface Skill {
  id: string;
  name: string;
  displayName: string;
  description: string;
  author: string;
  authorAvatar: string;
  category: SkillCategory;
  categoryLabel: string;
  icon?: string;
  tags: string[];
  installs: number;
  rating: number;
  version: string;
  updatedAt: string;
  readme?: string;
  examples?: string[];
  requirements?: string[];
}

export const categories = [
  { slug: "productivity", label: "生产力", icon: "Zap" },
  { slug: "developer-tools", label: "开发者工具", icon: "Code" },
  { slug: "entertainment", label: "娱乐", icon: "Gamepad2" },
  { slug: "automation", label: "自动化", icon: "Bot" },
  { slug: "communication", label: "通讯", icon: "MessageCircle" },
  { slug: "smart-home", label: "智能家居", icon: "Home" },
];

export const skills: Skill[] = [
  {
    id: "github",
    name: "github",
    displayName: "GitHub",
    description: "GitHub 操作全能工具 - 管理 issues/PRs、查看 CI 状态、代码审查",
    author: "openclaw",
    authorAvatar: "https://github.com/openclaw.png",
    category: "developer-tools",
    categoryLabel: "开发者工具",
    tags: ["git", "collaboration", "ci/cd"],
    installs: 15234,
    rating: 4.8,
    version: "2.1.0",
    updatedAt: "2024-03-01",
    readme: "GitHub Skill\\n\\n使用 gh CLI 与 GitHub 仓库、issues、PRs 和 CI 交互。\\n\\n何时使用：\\n- 检查 PR 状态、审查或合并准备情况\\n- 查看 CI/工作流运行状态和日志\\n- 创建、关闭或评论 issues\\n- 创建或合并 pull requests\\n\\n常用命令：\\ngh pr list --repo owner/repo\\ngh pr checks 55 --repo owner/repo\\ngh issue list --repo owner/repo --state open",
    examples: [
      "检查我的 PR #42 的 CI 状态",
      "列出 openclaw/openclaw 的所有 open issues",
      "为这个 bug 创建一个新的 issue"
    ],
    requirements: ["gh CLI 已安装", "已运行 gh auth login"]
  },
  {
    id: "apple-notes",
    name: "apple-notes",
    displayName: "Apple Notes",
    description: "通过 memo CLI 管理 Apple Notes - 创建、查看、编辑、删除和搜索笔记",
    author: "openclaw",
    authorAvatar: "https://github.com/openclaw.png",
    category: "productivity",
    categoryLabel: "生产力",
    tags: ["notes", "macos", "icloud"],
    installs: 8932,
    rating: 4.6,
    version: "1.3.0",
    updatedAt: "2024-02-15",
    readme: "Apple Notes Skill\\n\\n通过 memo CLI 在 macOS 上管理 Apple Notes。\\n\\n功能：\\n- 创建新笔记\\n- 查看现有笔记\\n- 编辑笔记内容\\n- 删除笔记\\n- 搜索笔记\\n\\n安装要求：\\nbrew install memo",
    examples: [
      "创建一个新的笔记 titled '会议记录'",
      "搜索包含 '项目' 的所有笔记",
      "列出我最近的 10 个笔记"
    ],
    requirements: ["macOS", "memo CLI"]
  },
  {
    id: "things-mac",
    name: "things-mac",
    displayName: "Things 3",
    description: "管理 Things 3 任务 - 通过 things CLI 添加/更新项目和待办事项",
    author: "openclaw",
    authorAvatar: "https://github.com/openclaw.png",
    category: "productivity",
    categoryLabel: "生产力",
    tags: ["tasks", "gtd", "macos"],
    installs: 6543,
    rating: 4.7,
    version: "1.2.0",
    updatedAt: "2024-02-20",
    readme: "Things 3 Skill\\n\\n通过 things CLI 管理 Things 3 任务。\\n\\n功能：\\n- 添加待办事项\\n- 更新项目\\n- 管理任务列表\\n- 查看今日/即将到来的任务\\n\\n使用示例：\\nthings add '完成报告' --list '工作'",
    examples: [
      "添加一个待办事项 '买牛奶' 到购物清单",
      "显示我今天的任务",
      "把 '完成报告' 标记为完成"
    ],
    requirements: ["macOS", "Things 3 app", "things CLI"]
  },
  {
    id: "weather",
    name: "weather",
    displayName: "Weather",
    description: "获取当前天气和预报 - 支持 wttr.in 或 Open-Meteo，无需 API key",
    author: "openclaw",
    authorAvatar: "https://github.com/openclaw.png",
    category: "productivity",
    categoryLabel: "生产力",
    tags: ["weather", "forecast", "cli"],
    installs: 12105,
    rating: 4.5,
    version: "1.1.0",
    updatedAt: "2024-01-28",
    readme: "Weather Skill\\n\\n获取当前天气和预报，无需 API key。\\n\\n数据源：\\n- wttr.in\\n- Open-Meteo\\n\\n使用：\\n直接询问任何城市的天气即可。",
    examples: [
      "北京今天天气怎么样？",
      "显示纽约未来 3 天的天气预报",
      "东京现在的温度是多少？"
    ],
    requirements: ["网络连接"]
  },
  {
    id: "sonoscli",
    name: "sonoscli",
    displayName: "Sonos",
    description: "控制 Sonos 音箱 - 发现、播放、音量调节、组群管理",
    author: "openclaw",
    authorAvatar: "https://github.com/openclaw.png",
    category: "smart-home",
    categoryLabel: "智能家居",
    tags: ["audio", "speaker", "music"],
    installs: 3421,
    rating: 4.4,
    version: "1.0.0",
    updatedAt: "2024-01-15",
    readme: "Sonos Skill\\n\\n控制 Sonos 音箱系统。\\n\\n功能：\\n- 发现网络中的 Sonos 设备\\n- 播放/暂停/跳过\\n- 音量调节\\n- 组群管理\\n- 队列管理\\n\\n使用：\\n确保 Sonos 设备和 OpenClaw 在同一网络中。",
    examples: [
      "播放客厅音箱",
      "把音量调到 50%",
      "跳过这首歌",
      "创建一个包含客厅和卧室的组群"
    ],
    requirements: ["Sonos 设备", "同一局域网"]
  },
  {
    id: "openhue",
    name: "openhue",
    displayName: "Philips Hue",
    description: "控制 Philips Hue 智能灯具和场景 - 通过 OpenHue CLI",
    author: "openclaw",
    authorAvatar: "https://github.com/openclaw.png",
    category: "smart-home",
    categoryLabel: "智能家居",
    tags: ["lights", "smart-home", "philips"],
    installs: 2876,
    rating: 4.3,
    version: "1.0.0",
    updatedAt: "2024-01-10",
    readme: "Philips Hue Skill\\n\\n通过 OpenHue CLI 控制 Philips Hue 智能灯具。\\n\\n功能：\\n- 开关灯具\\n- 调节亮度\\n- 更改颜色\\n- 激活场景\\n\\n设置：\\n需要先配对 Hue Bridge。",
    examples: [
      "打开客厅灯",
      "把卧室灯调成暖白色",
      "激活电影场景"
    ],
    requirements: ["Philips Hue Bridge", "OpenHue CLI"]
  },
  {
    id: "bear-notes",
    name: "bear-notes",
    displayName: "Bear Notes",
    description: "通过 grizzly CLI 创建、搜索和管理 Bear 笔记",
    author: "openclaw",
    authorAvatar: "https://github.com/openclaw.png",
    category: "productivity",
    categoryLabel: "生产力",
    tags: ["notes", "markdown", "macos"],
    installs: 4521,
    rating: 4.5,
    version: "1.1.0",
    updatedAt: "2024-02-05",
    readme: "Bear Notes Skill\\n\\n通过 grizzly CLI 管理 Bear 笔记。\\n\\n功能：\\n- 创建笔记\\n- 搜索笔记\\n- 导出笔记\\n\\n支持 Markdown 格式。",
    examples: [
      "创建一个新的 Bear 笔记",
      "搜索包含 '想法' 的笔记",
      "导出我的笔记"
    ],
    requirements: ["macOS", "Bear app", "grizzly CLI"]
  },
  {
    id: "gh-issues",
    name: "gh-issues",
    displayName: "GitHub Issues Bot",
    description: "自动获取 GitHub issues，生成修复代码并提交 PR，监控审查意见",
    author: "openclaw",
    authorAvatar: "https://github.com/openclaw.png",
    category: "developer-tools",
    categoryLabel: "开发者工具",
    tags: ["github", "automation", "bot"],
    installs: 7892,
    rating: 4.7,
    version: "2.0.0",
    updatedAt: "2024-02-25",
    readme: "GitHub Issues Bot\\n\\n自动化的 GitHub issue 修复机器人。\\n\\n工作流程：\\n1. 获取 GitHub issues\\n2. 生成修复代码\\n3. 提交 PR\\n4. 监控审查意见\\n\\n使用：\\n配置后自动运行，或手动触发特定 issue。",
    examples: [
      "自动修复标记为 'good first issue' 的问题",
      "为 issue #123 生成修复",
      "检查待处理的 PR 审查意见"
    ],
    requirements: ["GitHub Token", "Repo 权限"]
  },
  {
    id: "gifgrep",
    name: "gifgrep",
    displayName: "GIF Search",
    description: "搜索 GIF 动图 - CLI/TUI 界面，支持下载和提取静态帧",
    author: "openclaw",
    authorAvatar: "https://github.com/openclaw.png",
    category: "entertainment",
    categoryLabel: "娱乐",
    tags: ["gif", "search", "images"],
    installs: 9234,
    rating: 4.6,
    version: "1.2.0",
    updatedAt: "2024-02-10",
    readme: "GIF Search Skill\\n\\n搜索和下载 GIF 动图。\\n\\n功能：\\n- 搜索 GIF\\n- 下载结果\\n- 提取静态帧\\n- 生成帧表格\\n\\n使用：\\nTUI 界面让浏览变得简单。",
    examples: [
      "搜索 '开心' 的 GIF",
      "下载第 3 个结果",
      "提取这个 GIF 的前 5 帧"
    ],
    requirements: []
  },
  {
    id: "blogwatcher",
    name: "blogwatcher",
    displayName: "Blog Watcher",
    description: "监控博客和 RSS/Atom feeds 的更新 - blogwatcher CLI",
    author: "openclaw",
    authorAvatar: "https://github.com/openclaw.png",
    category: "automation",
    categoryLabel: "自动化",
    tags: ["rss", "monitoring", "blogs"],
    installs: 3456,
    rating: 4.2,
    version: "1.0.0",
    updatedAt: "2024-01-20",
    readme: "Blog Watcher Skill\\n\\n监控博客和 RSS/Atom feeds 的更新。\\n\\n功能：\\n- 添加 feeds 监控\\n- 检查更新\\n- 通知新内容\\n\\n使用：\\n配置监控列表后自动检查。",
    examples: [
      "添加这个 RSS feed 到监控",
      "检查所有 feeds 的更新",
      "显示监控列表"
    ],
    requirements: ["blogwatcher CLI"]
  },
  {
    id: "gemini",
    name: "gemini",
    displayName: "Gemini CLI",
    description: "Google Gemini CLI - 用于一次性问答、摘要和生成",
    author: "openclaw",
    authorAvatar: "https://github.com/openclaw.png",
    category: "developer-tools",
    categoryLabel: "开发者工具",
    tags: ["ai", "google", "llm"],
    installs: 11234,
    rating: 4.5,
    version: "1.3.0",
    updatedAt: "2024-02-28",
    readme: "Gemini CLI Skill\\n\\nGoogle Gemini 的命令行界面。\\n\\n功能：\\n- 一次性问答\\n- 文本摘要\\n- 内容生成\\n\\n使用：\\n直接输入问题即可。",
    examples: [
      "总结一下这篇文章",
      "为这段代码写注释",
      "把这个翻译成中文"
    ],
    requirements: ["Gemini CLI", "API Key"]
  },
  {
    id: "apple-reminders",
    name: "apple-reminders",
    displayName: "Apple Reminders",
    description: "通过 remindctl CLI 管理 Apple Reminders - 列表、添加、编辑、完成",
    author: "openclaw",
    authorAvatar: "https://github.com/openclaw.png",
    category: "productivity",
    categoryLabel: "生产力",
    tags: ["reminders", "tasks", "macos"],
    installs: 5678,
    rating: 4.4,
    version: "1.1.0",
    updatedAt: "2024-01-25",
    readme: "Apple Reminders Skill\\n\\n通过 remindctl CLI 管理 Apple Reminders。\\n\\n功能：\\n- 查看列表\\n- 添加提醒\\n- 编辑提醒\\n- 标记完成\\n- 删除提醒\\n\\n使用：\\n支持自然语言输入日期。",
    examples: [
      "添加一个提醒 '下午 3 点开会'",
      "把我今天的购物清单显示出来",
      "把 '买牛奶' 标记为完成"
    ],
    requirements: ["macOS", "remindctl CLI"]
  },
];
