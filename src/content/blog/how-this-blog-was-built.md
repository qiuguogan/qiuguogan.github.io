---
title: "从空白文件夹到上线：这个博客是怎么搭起来的"
description: "把「晚风集」从零搭起来并发布到 GitHub Pages 的全过程：怎么选型、骨架怎么摆、本机踩到哪两个坑，以及一次绕开 git push 的部署。"
pubDate: 2026-12-25
tags: ["技术笔记", "Astro", "GitHub Pages"]
---

> 工具是可以慢慢换的，但先把第一版做出来，比什么都重要。

## 写在前面

第一篇《你好，世界》里我说过，这个站「很小，小到只有一篇开张的文章」。现在它有了第二篇，这一篇想写点更实在的东西：从头到尾，它是怎么被搭起来、又是怎么上线到 GitHub Pages 的。

整个过程没有买服务器，没有备案，没有写一行后端代码。下面按顺序讲一遍，踩过的坑都留在原地，也许对也想搭自己博客的人有点用。

## 一、先选一条最轻的路

「个人博客」能对应的方案太多了，大致分三类：

| 方案 | 代表 | 特点 |
| --- | --- | --- |
| 静态生成器 | Astro、Hugo、Hexo | 写 Markdown，构建出纯静态页面 |
| 文档向 | VitePress、Docusaurus | 自带侧栏和搜索，更像知识库 |
| 零代码 | 模板站、笔记发布工具 | 最快上线，但定制受限 |

我最后选了 **Astro**。原因很实际：它默认几乎不输出 JavaScript，内容集合有类型校验，代码高亮自带浅色和深色两套主题；哪天想加点交互，还能在同一个项目里混写 React 或 Vue 组件。Hugo 构建更快、主题更多，Hexo 的中文教程最全，都是很好的备选。

托管平台只看了三个：

| 平台 | 免费额度 | 国内访问 |
| --- | --- | --- |
| GitHub Pages | 1GB 仓库，约 100GB/月 | `github.io` 一般可直连 |
| Cloudflare Pages | 带宽不限 | 默认域名在部分网络超时 |
| EdgeOne Pages | 免费套餐含国内节点 | 快，但需绑定已备案域名 |

先用 GitHub Pages：不用备案、不用域名，推送即发布。等以后真的有人看了，再考虑域名和国内节点。

顺带避开两个已经过时的选项：Gitee Pages 已下线，CODING Pages 也在 2025 年 9 月停服，网上旧教程里的链接别再点了。

## 二、搭骨架：先把目录想清楚

Astro 的约定很朴素：`src/pages/` 下的每个文件对应一条路由，`src/content/` 下放带校验的文章。目录长这样：

```text
blog/
├── astro.config.mjs    # 域名、代码高亮
├── public/             # favicon 等静态文件
└── src/
    ├── config.ts       # 站名、导航、社交链接
    ├── content/blog/   # 文章，一篇一个 .md
    ├── layouts/        # 页面骨架
    ├── components/     # 头尾、文章列表
    ├── pages/          # 首页 / 文章 / 标签 / 关于 / RSS
    └── styles/         # 全局样式与配色
```

文章的元信息用 zod 定义，写错字段构建时就会报错，而不是上线后才发现页面一片空白：

```ts
schema: z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
})
```

再用 glob loader 自动收集文章，下划线开头的文件会被跳过，正好拿来放草稿：

```ts
loader: glob({
  pattern: '**/[^_]*.{md,mdx}',
  base: './src/content/blog',
})
```

站点信息全部集中在 `src/config.ts`，换站名、改导航只动这一个文件。样式集中在 `global.css` 顶部的 CSS 变量：浅色是米白纸感配朱红印章色，深色只要把同一组变量换掉，不用写两套 CSS。主题切换靠 `data-theme` 属性加 localStorage 记住选择；没有 JavaScript 时用 `prefers-color-scheme` 跟随系统。

字体全部用系统字体栈，不引任何外部 CDN，国内访问不会被字体或图标库卡住。

## 三、把「读起来舒服」当成功能

功能清单很短：首页有 Hero、文章列表和侧栏（简介、标签、RSS）；文章页有日期、阅读时长、标签和正文排版；另外还有标签归档、关于页、404 和 `/rss.xml`。阅读时长是构建时算好写进页面的，不需要后端：

```ts
const cjk = text.match(/[\u4e00-\u9fff]/g) ?? [];
const rest = text.replace(/[\u4e00-\u9fff]/g, ' ');
const words = rest.match(/[A-Za-z0-9]+/g) ?? [];
const minutes = Math.max(1, Math.round(
  cjk.length / 350 + words.length / 220,
));
```

真正花时间的是排版细节：标题前的小红条、引用卡的左侧竖线、有序列表的朱红序号、代码块的浅深双主题。这些东西不难，但决定了别人愿不愿意多读一段。

## 四、先在本机把难看的地方看一遍

构建成功不代表能看。`npm run build` 用不到 3 秒就生成了 7 个页面，然后 `npm run preview` 起本地预览，用无头模式的 Edge 分别截了宽屏首页、文章页、390px 宽的移动端和深色模式。

这一轮查出两个问题：

1. **页脚的左右留白没了**。`.site-footer .inner` 的 `padding` 覆盖了 `.container` 的左右内边距，页脚文字直接贴到了屏幕边缘。分开写上下和左右的内边距后恢复。
2. **示例代码有一行太长**，在手机上要横向滚动才能看全。把那行拆成多行，滚动条就消失了。

> 截图检查算不上自动化测试，但它比盯着构建日志可靠得多。

## 五、本机遇到的两个环境坑

**npm 官方源连不上。** 安装依赖一直卡住，于是在 `blog/.npmrc` 里加了 `registry=https://registry.npmmirror.com`。这只影响本机，提交前记得别把私有源配置带进别的项目。

**原生编译器模块被系统拦截。** 构建时报 `Cannot find native binding`：Astro 的编译器依赖一个 Windows 原生 `.node` 模块，而这台机器的应用控制策略不允许加载它。解法是装官方提供的 WASM 回退包：

```bash
npm i --no-save --force \
  @astrojs/compiler-binding-wasm32-wasi@0.6.0
```

它不进 `package.json`，也不进 lockfile，只在本机 `node_modules` 生效。CI 跑在 Linux 上，用的是原生绑定，不需要这一步。

## 六、部署：一条工作流，外加一次绕路

GitHub Pages 的自动部署由 `.github/workflows/deploy.yml` 完成：推送到 `main`，安装依赖、构建、上传 `dist/`，再交给 Pages 发布。几个细节：

- 用当前最新的大版本：`checkout@v7`、`setup-node@v7`、`configure-pages@v6`、`upload-pages-artifact@v5`、`deploy-pages@v5`，都运行在 Node 24 上。
- 权限只给 `contents: read`、`pages: write`、`id-token: write`，`concurrency` 保证同一时间只有一次发布。
- CI 在海外运行器上，安装步骤显式切回官方源，并把 lockfile 里记录的镜像地址一并改写：`npm ci --registry=https://registry.npmjs.org --replace-registry-host=always`。

```yaml
- name: Build
  run: npm run build

- name: Configure Pages
  uses: actions/configure-pages@v6
```

仓库 Settings → Pages 里的 Source 选 **GitHub Actions**，之后每次推送自动发布，不用手动维护 `gh-pages` 分支。

然后是一个小插曲。部署时所在的网络能访问 `api.github.com`，却连不上 `github.com`，`git push` 走不通。于是换了一条路：用 GitHub REST API 建了公开仓库、写提交、开 Pages。中间踩了个 409，空仓库不能直接创建 tree，得先用 Contents API 写一个 `README.md` 生成初始提交，再基于它创建 tree 和 commit，最后更新 `main` 引用。流水线第一次运行就成功了。

之后在两张表上对齐了状态：README 里记下当前部署地址；本地仓库等能连上 `github.com` 之后，`git fetch origin && git reset --hard origin/main` 一次，两边历史就一致了。

## 七、上线后的验收

| 检查项 | 结果 |
| --- | --- |
| 首页 / 文章页 / 关于页 | 均 200 |
| RSS `/rss.xml` | 200，链接指向新域名 |
| 样式文件 | 200，配色和间距正常 |
| 标签页 `/tags/随笔/` | 200 |
| 不存在的路径 | 返回自定义 404 |

还有两件容易被忽略的事：`<link rel="canonical">` 和 RSS 里的绝对链接有没有都换成正式域名。它们统一来自 `astro.config.mjs` 里的 `site`，忘了改，搜索引擎和订阅器就会收到一个不存在的地址。

## 八、以后

写新文章只需要在 `src/content/blog/` 新建一个 `.md`，推送 `main`，一两分钟后上线。剩下想加的东西排在后面：归档页、站内搜索（Pagefind，构建时生成索引，不需要后端）、评论（Giscus），以及一个自己的域名。

回头看，搭建本身没有什么高深的技术，难的是决定「先开始写」。工具选型可以纠结一下午，写第一篇文章却只花了一个晚上。所以如果你也想有一块自己的地方，别在选型上耗太久，先让它上线，再让它变好。

## 写在最后

这是「晚风集」的第二篇。第一篇是开张，这一篇算是装修记录。希望下次再写和博客搭建有关的东西时，是来写「终于绑上了自己的域名」，而不是又换了一个框架。

— 2026 年冬
