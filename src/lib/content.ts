import { getCollection } from 'astro:content';

export async function getProducts() {
  return (await getCollection('products')).sort((a, b) => a.data.order - b.data.order);
}

export async function getPosts() {
  return (await getCollection('blog', (p) => import.meta.env.DEV || !p.data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
}
