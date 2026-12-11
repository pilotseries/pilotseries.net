// ビルドのときに GitHub Releases の最新版を読み、OS ごとのダウンロード URL を決める。
// 添付ファイル名に版が入っている（例 DriftPilot-0.2.10-windows-x64.zip）ので、
// releases/latest/download/<固定名> は使えない。1 時間ごとのビルドで最新に追いつく。

export type DownloadLink = { os: string; label: string; url: string; size?: number };
export type ReleaseInfo = {
  version?: string;
  publishedAt?: string;
  pageUrl: string;
  links: DownloadLink[];
  checksumsUrl?: string;
};

type AssetRule = { os: string; label: string; pattern: string };

const cache = new Map<string, Promise<ReleaseInfo>>();

export function getLatestRelease(repo: string, rules: AssetRule[]): Promise<ReleaseInfo> {
  const key = repo + JSON.stringify(rules);
  if (!cache.has(key)) cache.set(key, load(repo, rules));
  return cache.get(key)!;
}

async function load(repo: string, rules: AssetRule[]): Promise<ReleaseInfo> {
  const pageUrl = `https://github.com/${repo}/releases/latest`;
  const fallback: ReleaseInfo = {
    pageUrl,
    links: rules.map((r) => ({ os: r.os, label: r.label, url: pageUrl })),
  };
  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'pilotseries-site-build',
    };
    const token = process.env.GITHUB_TOKEN;
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers });
    if (!res.ok) {
      console.warn(`[releases] ${repo}: HTTP ${res.status}. Releases のページへのリンクにします`);
      return fallback;
    }
    const data = (await res.json()) as {
      tag_name: string;
      published_at: string;
      html_url: string;
      assets: { name: string; browser_download_url: string; size: number }[];
    };
    const links = rules.map((r) => {
      const re = new RegExp(r.pattern);
      const a = data.assets.find((x) => re.test(x.name));
      return a
        ? { os: r.os, label: r.label, url: a.browser_download_url, size: a.size }
        : { os: r.os, label: r.label, url: data.html_url };
    });
    const sums = data.assets.find((x) => x.name === 'SHA256SUMS.txt');
    return {
      version: data.tag_name.replace(/^v/, ''),
      publishedAt: data.published_at,
      pageUrl: data.html_url,
      links,
      checksumsUrl: sums?.browser_download_url,
    };
  } catch (e) {
    console.warn(`[releases] ${repo}: ${(e as Error).message}. Releases のページへのリンクにします`);
    return fallback;
  }
}

export function formatSize(bytes?: number): string {
  if (!bytes) return '';
  return `${(bytes / 1024 / 1024).toFixed(0)} MB`;
}
