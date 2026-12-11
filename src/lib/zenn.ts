// ビルドのときに Zenn の RSS を読み、トップに出す記事を決める。1 時間ごとのビルドで新しい記事に追いつく。

export const ZENN_USER = 'pilotseries';
export const ZENN_URL = `https://zenn.dev/${ZENN_USER}`;

export type ZennArticle = { title: string; url: string; date: Date; summary: string };

const pick = (xml: string, tag: string) => {
  const m = xml.match(new RegExp(`<${tag}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${tag}>`));
  return m ? m[1].trim() : '';
};

export async function getZennArticles(limit = 3): Promise<ZennArticle[]> {
  try {
    const res = await fetch(`${ZENN_URL}/feed`, { headers: { 'User-Agent': 'pilotseries-site-build' } });
    if (!res.ok) {
      console.warn(`[zenn] HTTP ${res.status}. 記事なしで組み立てます`);
      return [];
    }
    const xml = await res.text();
    return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
      .map(([, item]) => {
        const summary = pick(item, 'description');
        return {
          title: pick(item, 'title'),
          url: pick(item, 'link'),
          date: new Date(pick(item, 'pubDate')),
          summary: summary.length > 90 ? `${summary.slice(0, 90).replace(/\.{3}$/, '')}…` : summary,
        };
      })
      .filter((a) => a.title && a.url.startsWith(`${ZENN_URL}/`))
      .slice(0, limit);
  } catch (e) {
    console.warn(`[zenn] ${(e as Error).message}. 記事なしで組み立てます`);
    return [];
  }
}
