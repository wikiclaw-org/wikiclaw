import { redis } from "./redis";
import { Category } from "./types";

export async function getAllCategories(): Promise<Category[]> {
  const raw = await redis.hgetall<Record<string, string>>("categories:all");
  if (!raw) return [];

  const pipeline = redis.pipeline();
  const slugs = Object.keys(raw);
  for (const slug of slugs) {
    pipeline.hgetall(`category:${slug}`);
  }
  const results = await pipeline.exec<(Category | null)[]>();
  return results
    .filter((c): c is Category => c !== null)
    .sort((a, b) => b.count - a.count);
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const category = await redis.hgetall<Category>(`category:${slug}`);
  return category;
}
