import { defineConfig } from 'astro/config';

// 正式站点地址：RSS、canonical、OG 链接都基于它生成。
// 若日后绑定自定义域名，把这里和 src/config.ts 的 url 一起改掉。
export default defineConfig({
  site: 'https://qiuguogan.github.io',
  compressHTML: true,
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
