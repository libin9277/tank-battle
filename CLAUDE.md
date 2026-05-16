# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

AIXM — 本地 Web 应用展示与预览平台。用户将静态 Web 应用的构建产物放入 `showcase-apps/{slug}/` 目录，平台通过 iframe 提供在线预览，支持搜索、标签筛选和响应式视口切换。

数据存储在项目根目录的 `showcase-config.json`（JSON 文件读写，无数据库）。

## Commands

```bash
npm run dev      # 开发服务器 (localhost:3000)
npm run build    # 生产构建
npm run start    # 启动生产服务器
npm run lint     # ESLint 检查
```

无测试框架配置。

## Architecture

```
src/
├── app/
│   ├── page.tsx                    # 首页：应用卡片列表 + 搜索/标签筛选
│   ├── layout.tsx                  # 根布局 (zh-CN, Geist 字体, CSS 变量主题)
│   ├── globals.css                 # Tailwind v4 + CSS 变量（亮/暗色）
│   ├── admin/page.tsx              # 管理页面：CRUD 应用配置
│   ├── app/[slug]/page.tsx         # 应用详情页（Server Component）
│   ├── app/[slug]/AppDetailClient  # iframe 预览 + 侧边信息面板
│   ├── api/apps/route.ts           # GET 全部 / POST 新增
│   ├── api/apps/[slug]/route.ts    # GET / PUT / DELETE 单个应用
│   └── apps/[...path]/route.ts     # 静态文件代理（serve showcase-apps/ 目录）
├── components/
│   ├── AppCard.tsx                 # 应用卡片
│   ├── SearchBar.tsx               # 搜索框
│   ├── TagBadge.tsx                # 标签筛选按钮
│   └── IframePreview.tsx           # iframe 预览（桌面/平板/手机视口切换）
└── lib/
    ├── types.ts                    # ShowcaseApp / ShowcaseConfig 类型
    ├── config.ts                   # JSON 文件 CRUD 操作
    └── constants.ts                # 路径常量 + MIME 类型映射
```

### Key Data Flow

1. `showcase-config.json` 是唯一数据源，通过 `src/lib/config.ts` 读写
2. API 路由 (`/api/apps`) 暴露 CRUD 接口
3. `/apps/[...path]` 是静态文件代理路由，将 `showcase-apps/` 目录下的文件映射为 URL，带 SPA fallback
4. 首页通过 `fetch("/api/apps")` 客户端获取数据

### Adding a New App

将构建产物放到 `showcase-apps/{slug}/index.html`，然后通过管理页面 `/admin` 或 API 添加配置。

## Tech Stack

- Next.js 16 (App Router) + React 19 + TypeScript 5
- Tailwind CSS v4（`@import "tailwindcss"` 语法）
- 字体：Geist (next/font)
- 路径别名：`@/*` → `./src/*`

## Important Notes

- AGENTS.md 指示：此项目使用的 Next.js 版本有 breaking changes，编码前应参考 `node_modules/next/dist/docs/`
- 暗色模式通过 `prefers-color-scheme` CSS 媒体查询实现，非 JS 切换
- `generateSlug` 支持中文范围 `一-鿿`
