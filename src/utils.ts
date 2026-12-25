import type { CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** 按发布日期倒序，过滤草稿 */
export function sortPosts(posts: Post[]): Post[] {
  return [...posts]
    .filter((post) => !post.data.draft)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** 粗略估算阅读时长（中文约 350 字/分钟，英文约 220 词/分钟） */
export function readingTime(body: string | undefined): number {
  const text = (body ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!?\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/[#>*_\-|]/g, ' ');
  const cjk = (text.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const words = (text.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9]+/g) ?? []).length;
  return Math.max(1, Math.round(cjk / 350 + words / 220));
}

/** 用 UTC 字段格式化，避免时区导致日期偏移一天 */
export function formatDate(date: Date) {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return {
    iso: `${y}-${m}-${d}`,
    dot: `${y}.${m}.${d}`,
    cn: `${y} 年 ${m} 月 ${d} 日`,
  };
}

/** 文章链接 */
export function postUrl(post: Post): string {
  return `/blog/${post.id}/`;
}

/** 标签链接 */
export function tagUrl(tag: string): string {
  return `/tags/${encodeURIComponent(tag)}/`;
}

/** 统计所有标签及文章数 */
export function collectTags(posts: Post[]): { name: string; count: number }[] {
  const map = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      map.set(tag, (map.get(tag) ?? 0) + 1);
    }
  }
  return [...map.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
}
