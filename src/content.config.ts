import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    name: z.string(),
    // 検索で埋もれないよう、題名に必ず添える用途の言葉
    tagline: z.string(),
    summary: z.string(),
    status: z.enum(['released', 'coming-soon', 'development']),
    role: z.string(),
    headline: z.tuple([z.string(), z.string()]),
    order: z.number(),
    // 公開 repo（owner/name）。公開前は空でよい
    repo: z.string().optional(),
    // Releases の添付ファイルを OS ごとに選ぶための正規表現
    assets: z
      .array(z.object({ os: z.string(), label: z.string(), pattern: z.string() }))
      .default([]),
    platforms: z.array(z.string()),
    license: z.string().default('Apache-2.0'),
    image: z.string().optional(),
    screenshots: z.array(z.object({
      src: z.string(),
      alt: z.string(),
      caption: z.string(),
      width: z.number(),
      height: z.number(),
    })).default([]),
    screenshotNote: z.string().optional(),
    features: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
    steps: z.array(z.string()).default([]),
    safety: z.array(z.string()).default([]),
    startup: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
    faq: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
    related: z.array(z.object({ id: z.string(), text: z.string() })).default([]),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    product: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { products, blog };
