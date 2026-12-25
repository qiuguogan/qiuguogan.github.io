# 晚风集 · 个人博客

一个不需要服务器的静态个人博客，使用 [Astro](https://astro.build) 构建，内容为纯 Markdown。
构建产物是一堆静态文件，可以直接部署到 GitHub Pages、Cloudflare Pages、EdgeOne Pages、阿里云 OSS / 腾讯云 COS 等任意静态托管平台。

## 快速开始

> 环境要求：Node.js ≥ 22.12

```bash
npm install      # 安装依赖（.npmrc 已配置国内 npmmirror 镜像）
npm run dev      # 本地开发，默认 http://localhost:4321
npm run build    # 构建到 dist/
npm run preview  # 预览构建产物
```

## 目录结构

```text
blog/
├── astro.config.mjs          # Astro 配置（site 域名、代码高亮主题）
├── .github/workflows/        # GitHub Pages 自动部署流水线
├── public/
│   └── favicon.svg           # 站点图标
└── src/
    ├── config.ts             # ★ 站点信息：名字、简介、导航、作者
    ├── content.config.ts     # 文章集合定义（frontmatter 字段校验）
    ├── content/blog/         # ★ 文章目录，一篇一个 .md 文件
    │   └── hello-world.md
    ├── styles/global.css     # ★ 全局样式与配色变量（浅色 / 深色）
    ├── components/
    │   ├── Header.astro      # 顶部导航 + 主题切换
    │   ├── Footer.astro
    │   └── PostList.astro    # 文章列表
    ├── layouts/
    │   └── BaseLayout.astro  # 页面骨架、SEO / OG / RSS 声明
    ├── pages/
    │   ├── index.astro       # 首页
    │   ├── about.astro       # 关于页
    │   ├── blog/[id].astro   # 文章详情页 /blog/<文件名>/
    │   ├── tags/[tag].astro  # 标签归档页
    │   ├── rss.xml.js        # RSS 订阅源
    │   └── 404.astro         # 404 页
    └── utils.ts              # 排序、阅读时长、日期、标签工具
```

## 写一篇新文章

在 `src/content/blog/` 下新建 `my-post.md`，访问地址就是 `/blog/my-post/`：

```markdown
---
title: "文章标题"
description: "一句话摘要，会显示在列表、SEO 描述和 RSS 中"
pubDate: 2026-12-26
tags: ["随笔"]
draft: false        # 设为 true 则不会发布
---

正文从这里开始……
```

可选字段：`updatedDate`（修订日期）。标题会自动生成锚点，正文支持 GFM 表格、任务列表、代码高亮（浅色 / 深色双主题）。

## 个性化

| 想改什么 | 改哪里 |
| --- | --- |
| 站点名、标语、作者、导航、社交链接 | `src/config.ts` |
| 首页大标题与导语 | `src/config.ts` 中的 `HERO` |
| 浅色 / 深色配色 | `src/styles/global.css` 顶部的 CSS 变量 |
| 正式域名 | `astro.config.mjs` 的 `site` 与 `src/config.ts` 的 `url` |
| 顶部印章与头像上的字 | `Header.astro` 里的「晚」、首页侧栏的 `SITE.author.slice(0, 1)` |

## 部署（任选其一）

所有平台都只需要两步：**构建命令 `npm run build`，输出目录 `dist`**。

### GitHub Pages（附带自动流水线）

> 当前部署：<https://qiuguogan.github.io>（仓库 `qiuguogan/qiuguogan.github.io`，Pages Source 已设为 GitHub Actions，推送 `main` 即自动构建发布）。

1. 在 GitHub 新建公开仓库，把本项目推送到 `main` 分支。
2. 仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
3. 推送后 `.github/workflows/deploy.yml` 会自动构建并发布。

注意：
- 如果仓库名是 `<用户名>.github.io`，站点会发布在根路径，无需额外配置（请先把 `astro.config.mjs` 的 `site` 改成 `https://<用户名>.github.io`）。
- 如果是普通仓库（发布在 `/<仓库名>/` 子路径），需要在 `astro.config.mjs` 里加上 `base: '/<仓库名>/'`，否则样式和链接会 404。

### Cloudflare Pages / EdgeOne Pages / Netlify

在控制台连接 Git 仓库即可：构建命令填 `npm run build`，输出目录填 `dist`。
国内读者为主时，建议绑定已备案的自定义域名后再走 EdgeOne Pages 的国内节点。

### 阿里云 OSS / 腾讯云 COS

本地执行 `npm run build`，把 `dist/` 里的文件上传到存储桶并开启「静态网站托管」即可（国内节点绑定自定义域名需 ICP 备案）。

## 后续可加的东西

- 评论：Giscus（基于 GitHub Discussions，无需后端）
- 搜索：Pagefind（构建时生成静态索引）
- 统计：Umami / 51.la / Google Analytics
- 站点地图：`@astrojs/sitemap`

## 本地故障排查

如果 `npm run build` / `npm run dev` 报错 `Cannot find native binding`（Windows 的「应用控制策略」拦截了 Astro 编译器的原生模块，属于个别机器的安全策略限制），让编译器改用 WASM 回退即可，无需改动任何代码：

```bash
npm i --no-save --force @astrojs/compiler-binding-wasm32-wasi@0.6.0
```

之后重新执行 `npm run dev` 即可，构建日志里出现 `ExperimentalWarning: WASI` 属正常现象。
重新 `npm install` 后若该包被清理，再执行一次上面的命令即可。CI（Linux 运行器）不受此影响，无需这一步。
