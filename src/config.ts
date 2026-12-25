// 站点全局信息：改这里就能换名字、简介、导航和社交链接
export const SITE = {
  title: '晚风集',
  tagline: '写点代码，也写点生活',
  description: '晚风集的个人博客：记录技术笔记、生活随笔和一些未完成的想法。',
  author: 'Gan',
  bio: '白天写代码，晚上写点字。相信长期主义，也相信一篇好文章能穿过时间。',
  since: 2026,
  // 正式站点地址（同时记得与 astro.config.mjs 里的 site 保持一致）
  url: 'https://qiuguogan.github.io',
  nav: [
    { href: '/', label: '首页' },
    { href: '/about/', label: '关于' },
  ],
  social: {
    github: 'https://github.com/qiuguogan',
    rss: '/rss.xml',
  },
} as const;

/** 首页 Hero 区文案 */
export const HERO = {
  kicker: 'Personal notes · Est. 2026',
  titleLine1: '写点代码，',
  titleLine2: '也写点生活。',
  lede: '这里没有算法推荐，也没有信息流的催促。只有一些认真写下的字：关于技术，关于生活，关于那些值得被记住的瞬间。',
} as const;
