// @ts-check
import { execFileSync } from 'node:child_process';
import { copyFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = 'https://pilotseries.net';
const products = readdirSync('src/content/products').map((f) => f.replace(/\.md$/, ''));

// URL のもとになるファイル。sitemap の lastmod は、これらの最後の commit の日時にする
function sourcesFor(pathname) {
  if (pathname === '/') return ['src/pages/index.astro', 'src/content/products', 'src/content/blog'];
  if (pathname === '/products/') return ['src/pages/products.astro', 'src/content/products'];
  if (pathname === '/blog/') return ['src/pages/blog/index.astro', 'src/content/blog'];
  const post = pathname.match(/^\/blog\/(.+)\/$/);
  if (post) return [`src/content/blog/${post[1]}.md`];
  const name = pathname.replaceAll('/', '');
  if (products.includes(name)) return [`src/content/products/${name}.md`, 'src/pages/[product].astro'];
  return [`src/pages/${name}.astro`];
}

function lastCommitDate(files) {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...files], { encoding: 'utf8' }).trim();
    return out || undefined;
  } catch {
    return undefined;
  }
}

// GitHub Pages は転送を設定できないので、/sitemap.xml に sitemap index と同じ内容を置く
const sitemapAlias = {
  name: 'sitemap-alias',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const out = fileURLToPath(dir);
      copyFileSync(`${out}sitemap-index.xml`, `${out}sitemap.xml`);
    },
  },
};

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      serialize(item) {
        const lastmod = lastCommitDate(sourcesFor(new URL(item.url).pathname));
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
    sitemapAlias,
  ],
});
