import { redis } from "./redis";
import { Agent } from "./types";

export async function getAllAgents(): Promise<Agent[]> {
  const slugs = await redis.zrange<string[]>("agents:all", 0, -1);
  if (!slugs.length) return [];

  const pipeline = redis.pipeline();
  for (const slug of slugs) {
    pipeline.hgetall(`agent:${slug}`);
  }
  const results = await pipeline.exec<(Agent | null)[]>();
  return results.filter((a): a is Agent => a !== null);
}

export async function getAgentBySlug(slug: string): Promise<Agent | null> {
  const agent = await redis.hgetall<Agent>(`agent:${slug}`);
  return agent;
}

export async function getAgentsByCategory(categorySlug: string): Promise<Agent[]> {
  const slugs = await redis.smembers<string[]>(`category:${categorySlug}:agents`);
  if (!slugs.length) return [];

  const pipeline = redis.pipeline();
  for (const slug of slugs) {
    pipeline.hgetall(`agent:${slug}`);
  }
  const results = await pipeline.exec<(Agent | null)[]>();
  return results
    .filter((a): a is Agent => a !== null)
    .sort((a, b) => a.name.localeCompare(b.name));
}

export async function searchAgents(query: string): Promise<Agent[]> {
  const agents = await getAllAgents();
  const q = query.toLowerCase();
  return agents.filter(
    (a) =>
      a.name.toLowerCase().includes(q) ||
      a.role.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      a.slug.includes(q)
  );
}

export async function getFeaturedAgents(count: number): Promise<Agent[]> {
  const all = await getAllAgents();
  // Deterministic "featured" — pick agents with roles (more interesting)
  const withRoles = all.filter((a) => a.role && a.role.length > 0);
  const shuffled = withRoles.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

export async function getStats() {
  const stats = await redis.hgetall<{ totalAgents: string; totalCategories: string; lastUpdated: string }>("stats");
  return {
    totalAgents: parseInt(stats?.totalAgents || "0"),
    totalCategories: parseInt(stats?.totalCategories || "0"),
    lastUpdated: stats?.lastUpdated || "",
  };
}
