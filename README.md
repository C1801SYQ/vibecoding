# 🌃 Vibecoding Lab

> **AI × Human Creative Playground**
>
> AI共创实验室 — 探索由 AI 与人类共同创造的工具、游戏与创意项目。

[![Deploy to Cloudflare Pages](https://img.shields.io/badge/Deploy-Cloudflare%20Pages-orange?logo=cloudflare)](https://vibecoding.pages.dev)
[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6-purple?logo=vite)](https://vite.dev)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-cyan?logo=tailwindcss)](https://tailwindcss.com)

---

## ✨ 在线体验

🔗 **https://vibecoding.pages.dev**

手机浏览器打开即可使用，支持 PWA 安装到主屏幕。

---

## 📱 应用列表

### 效率工具

| 应用 | 说明 |
|------|------|
| 🍅 [番茄钟](https://vibecoding.pages.dev/apps/pomodoro) | 专注计时器，含任务管理和打卡统计 |
| 💰 [记账本](https://vibecoding.pages.dev/apps/expense) | 轻量记账，支持分类、图表、CSV导出 |
| 📝 [备忘录](https://vibecoding.pages.dev/apps/memo) | 彩色卡片笔记，支持搜索和分类 |
| ✅ [每日打卡](https://vibecoding.pages.dev/apps/habit) | 习惯养成打卡，连续天数统计 |

### 游戏娱乐

| 应用 | 说明 |
|------|------|
| 🕹️ [复古街机](https://vibecoding.pages.dev/apps/arcade) | 4合1游戏：贪吃蛇、俄罗斯方块、乒乓、打砖块 |
| 🔮 [算命先生](https://vibecoding.pages.dev/apps/fortune) | 趣味算命，星座运势、每日一卦 |

### 创意艺术

| 应用 | 说明 |
|------|------|
| ⚛️ [粒子物理](https://vibecoding.pages.dev/apps/particle) | 粒子物理沙盒，6种粒子和工具 |
| 🎹 [合成器](https://vibecoding.pages.dev/apps/synth) | 网页合成器，键盘+音序器+效果器 |
| 🎨 [生成艺术](https://vibecoding.pages.dev/apps/art) | 12种生成艺术算法画廊 |

### 实验项目

| 应用 | 说明 |
|------|------|
| 🌃 [赛博朋克仪表盘](https://vibecoding.pages.dev/apps/dashboard) | 交互式终端+矩阵雨+实时组件 |

---

## 🛠️ 技术栈

| 技术 | 用途 |
|------|------|
| **React 19** | UI 框架 |
| **TypeScript 5** | 类型安全 |
| **Vite 6** | 构建工具 |
| **TailwindCSS 4** | 样式系统 |
| **Framer Motion** | 动画引擎 |
| **React Router** | 路由管理 |
| **Lucide React** | 图标库 |

### 子项目技术栈

每个独立应用使用纯 HTML/CSS/JS，零依赖：
- HTML5 + CSS3
- Canvas API（动画、图表、游戏）
- Web Audio API（音效、合成器）
- LocalStorage（数据持久化）
- PWA（移动端支持）

---

## 🚀 本地开发

```bash
# 克隆仓库
git clone https://github.com/C1801SYQ/vibecoding.git
cd vibecoding

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

---

## 📦 Cloudflare Pages 部署

### 方式一：Git 集成（推荐）

1. 将仓库推送到 GitHub
2. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com)
3. 进入 **Workers & Pages** → **Create**
4. 连接 GitHub 仓库 `C1801SYQ/vibecoding`
5. 构建配置：
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
6. 点击 **Save and Deploy**

### 方式二：Wrangler CLI

```bash
npm install -g wrangler
wrangler login
wrangler pages deploy dist --project-name=vibecoding
```

部署完成后访问：**https://vibecoding.pages.dev**

---

## 📂 项目结构

```
vibecoding/
├── src/
│   ├── components/          # React 组件
│   ├── pages/               # 页面组件
│   ├── data/apps.ts         # 应用数据
│   ├── hooks/useStorage.ts  # 本地存储 Hooks
│   ├── App.tsx              # 路由配置
│   └── main.tsx             # 入口文件
├── public/
│   ├── apps/                # 10个独立 HTML 应用
│   ├── manifest.json        # PWA 配置
│   ├── robots.txt           # 爬虫配置
│   └── sitemap.xml          # 站点地图
├── index.html
├── vite.config.ts
└── package.json
```

---

## 📋 功能清单

- [x] 响应式首页设计（Apple/Linear 风格）
- [x] 应用分类系统（效率/游戏/创意/实验）
- [x] 实时搜索（支持中文、标签）
- [x] 应用详情页（功能特点、技术栈）
- [x] 应用内嵌运行（iframe 全屏体验）
- [x] 收藏系统（localStorage）
- [x] 最近使用记录
- [x] Framer Motion 动画
- [x] PWA 支持（可安装到主屏幕）
- [x] SEO 优化（meta、sitemap、robots.txt）
- [x] Cloudflare Pages 适配
- [x] 暗色主题

---

## 📄 License

MIT License — 自由使用。

> Built with ❤️ by AI × Human
