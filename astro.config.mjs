import { defineConfig } from 'astro/config';

// 黑白灰代码高亮：自定义 Shiki 主题，避免默认彩色主题打破整站单色风格
const monoLight = {
  name: 'mono-light',
  type: 'light',
  colors: {
    'editor.background': '#ffffff',
    'editor.foreground': '#1a1a1a',
  },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#8a8a8a', fontStyle: 'italic' } },
    { scope: ['keyword', 'keyword.control', 'storage', 'storage.type', 'storage.modifier'], settings: { foreground: '#111111', fontStyle: 'bold' } },
    { scope: ['string', 'string.quoted', 'punctuation.definition.string'], settings: { foreground: '#4d4d4d' } },
    { scope: ['constant', 'constant.numeric', 'constant.language', 'constant.character', 'support.constant'], settings: { foreground: '#3c3c3c' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call'], settings: { foreground: '#111111', fontStyle: 'bold' } },
    { scope: ['entity.name.tag', 'entity.other.attribute-name'], settings: { foreground: '#2a2a2a' } },
    { scope: ['variable', 'variable.parameter', 'variable.other'], settings: { foreground: '#333333' } },
    { scope: ['entity.name.type', 'support.type', 'support.class'], settings: { foreground: '#3f3f3f' } },
    { scope: ['punctuation', 'meta.bracket'], settings: { foreground: '#7a7a7a' } },
    { scope: ['markup.heading'], settings: { foreground: '#111111', fontStyle: 'bold' } },
    { scope: ['markup.bold'], settings: { fontStyle: 'bold' } },
    { scope: ['markup.italic'], settings: { fontStyle: 'italic' } },
    { scope: ['markup.inserted'], settings: { foreground: '#333333' } },
    { scope: ['markup.deleted'], settings: { foreground: '#333333', fontStyle: 'underline' } },
  ],
};

const monoDark = {
  name: 'mono-dark',
  type: 'dark',
  colors: {
    'editor.background': '#161616',
    'editor.foreground': '#e8e8e6',
  },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#8a8a8a', fontStyle: 'italic' } },
    { scope: ['keyword', 'keyword.control', 'storage', 'storage.type', 'storage.modifier'], settings: { foreground: '#ffffff', fontStyle: 'bold' } },
    { scope: ['string', 'string.quoted', 'punctuation.definition.string'], settings: { foreground: '#bdbdbd' } },
    { scope: ['constant', 'constant.numeric', 'constant.language', 'constant.character', 'support.constant'], settings: { foreground: '#d6d6d3' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call'], settings: { foreground: '#fafaf7', fontStyle: 'bold' } },
    { scope: ['entity.name.tag', 'entity.other.attribute-name'], settings: { foreground: '#e2e2df' } },
    { scope: ['variable', 'variable.parameter', 'variable.other'], settings: { foreground: '#dcdcda' } },
    { scope: ['entity.name.type', 'support.type', 'support.class'], settings: { foreground: '#c9c9c6' } },
    { scope: ['punctuation', 'meta.bracket'], settings: { foreground: '#9a9a9a' } },
    { scope: ['markup.heading'], settings: { foreground: '#ffffff', fontStyle: 'bold' } },
    { scope: ['markup.bold'], settings: { fontStyle: 'bold' } },
    { scope: ['markup.italic'], settings: { fontStyle: 'italic' } },
    { scope: ['markup.inserted'], settings: { foreground: '#d6d6d3' } },
    { scope: ['markup.deleted'], settings: { foreground: '#d6d6d3', fontStyle: 'underline' } },
  ],
};

// 正式站点地址：RSS、canonical、OG 链接都基于它生成。
// 若日后绑定自定义域名，把这里和 src/config.ts 的 url 一起改掉。
export default defineConfig({
  site: 'https://qiuguogan.github.io',
  compressHTML: true,
  markdown: {
    shikiConfig: {
      themes: {
        light: monoLight,
        dark: monoDark,
      },
    },
  },
});
