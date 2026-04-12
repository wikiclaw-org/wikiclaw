export interface AgentRaw {
  id: string;
  category: string;
  name: string;
  role: string;
  path: string;
  deploy: string;
}

export type Agent = {
  id: string;
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  role: string;
  path: string;
  deployUrl: string;
  soulMd: string | null;
  [key: string]: unknown;
};

export type Category = {
  name: string;
  slug: string;
  count: number;
  [key: string]: unknown;
};

export interface SiteStats {
  totalAgents: number;
  totalCategories: number;
  lastUpdated: string;
}
