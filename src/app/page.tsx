import Link from "next/link";
import Image from "next/image";
import { getAllCategories } from "@/lib/categories";
import { getAllAgents, getFeaturedAgents, getStats } from "@/lib/agents";
import { Agent } from "@/lib/types";
import HeroSearchBar from "@/components/search/HeroSearchBar";

export const revalidate = 3600;

function AgentLink({ agent }: { agent: Agent }) {
  return (
    <Link href={`/agents/${agent.slug}`} className="text-[#0645ad] hover:underline">
      {agent.name}
    </Link>
  );
}

const categoryEmojis: Record<string, string> = {
  business: "💼",
  creative: "🎨",
  data: "📊",
  education: "🎓",
  engineering: "⚙️",
  finance: "💰",
  healthcare: "🏥",
  legal: "⚖️",
  marketing: "📣",
  operations: "🔧",
  productivity: "✅",
  research: "🔬",
  sales: "💵",
  security: "🔒",
  support: "💬",
  writing: "✍️",
  coding: "💻",
  design: "🎨",
  communication: "📨",
  development: "💻",
  devops: "🚀",
  ai: "🤖",
  social: "👥",
  travel: "✈️",
  food: "🍔",
  health: "❤️",
};

function getCategoryEmoji(slug: string): string {
  if (categoryEmojis[slug]) return categoryEmojis[slug];
  const firstWord = slug.split("-")[0];
  return categoryEmojis[firstWord] || "📁";
}

export default async function HomePage() {
  const [categories, featured, stats, allAgents] = await Promise.all([
    getAllCategories(),
    getFeaturedAgents(1),
    getStats(),
    getAllAgents(),
  ]);

  const featuredAgent = featured[0];

  const agentsWithRoles = allAgents.filter((a) => a.role && a.role.length > 30);
  const shuffled = [...agentsWithRoles].sort(() => 0.5 - Math.random());
  const didYouKnow = shuffled.slice(0, 5);
  const recentAgents = allAgents.slice(-8).reverse();

  const topCategories = categories.slice(0, 12);

  return (
    <div className="flex flex-1 flex-col">
      {/* === DARK OPENCLAW HERO === */}
      <section className="claw-hero">
        <div className="claw-stars" />
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 pt-12 pb-16 text-center sm:pt-16 sm:pb-20">
          {/* Mascot logo */}
          <div className="mb-5 flex justify-center sm:mb-7">
            <Image
              src="/logo-mark.png"
              alt="WikiClaw mascot"
              width={180}
              height={180}
              className="logo-glow h-[130px] w-[130px] sm:h-[180px] sm:w-[180px]"
              priority
            />
          </div>

          {/* Tagline pill */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#3a2a35] bg-[#1c1424]/60 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-wider text-[#ff9a85] backdrop-blur sm:px-3.5 sm:text-[0.78rem]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff4438] shadow-[0_0_8px_rgba(255,68,56,0.8)]" />
            Encyclopedia for OpenClaw
          </div>

          <h1 className="font-serif-display text-[2.5rem] font-medium leading-[1.05] tracking-tight text-white sm:text-[3.5rem] md:text-[4rem]">
            Wiki<span className="bg-gradient-to-br from-[#ff7849] to-[#ff4438] bg-clip-text text-transparent">Claw</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-[0.95rem] leading-relaxed text-[#a5a5b8] sm:text-[1.05rem]">
            Browse, search and discover everything in the{" "}
            <Link href="https://openclaw.ai" className="text-[#ff9a85] hover:text-[#ffb59f] hover:underline">
              OpenClaw
            </Link>{" "}
            ecosystem. {stats.totalAgents} production-ready agents, 5,400+ skills, and a growing community.
          </p>

          {/* Hero search */}
          <div className="mx-auto mt-7 max-w-2xl sm:mt-8">
            <HeroSearchBar />
            <p className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[0.78rem] text-[#5a5a6e] sm:text-[0.82rem]">
              <span>Try:</span>
              <Link href="/search?q=customer" className="hover:text-[#a5a5b8] hover:underline">customer support</Link>
              <span className="text-[#3a3a4a]">·</span>
              <Link href="/search?q=code" className="hover:text-[#a5a5b8] hover:underline">code review</Link>
              <span className="text-[#3a3a4a]">·</span>
              <Link href="/search?q=marketing" className="hover:text-[#a5a5b8] hover:underline">marketing</Link>
              <span className="text-[#3a3a4a]">·</span>
              <Link href="/search?q=research" className="hover:text-[#a5a5b8] hover:underline">research</Link>
            </p>
          </div>

        </div>

        {/* Smooth fade to white */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white" />
      </section>

      {/* === STATS SHOWCASE STRIP === */}
      <section className="border-b border-[#eaecf0] bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-6 sm:py-8">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            <div className="stat-card !p-3 sm:!p-[1.1rem_1.25rem]">
              <div className="text-[0.7rem] font-semibold uppercase tracking-wider text-[#7c7c8e] sm:text-[0.75rem]">
                Agents
              </div>
              <div className="font-serif-display mt-1 text-[1.6rem] leading-none text-[#1a1a1a] sm:text-[2rem]">
                {stats.totalAgents}
              </div>
              <div className="mt-1 text-[0.75rem] text-[#54595d] sm:text-[0.82rem]">
                Production-ready
              </div>
            </div>
            <div className="stat-card !p-3 sm:!p-[1.1rem_1.25rem]">
              <div className="text-[0.7rem] font-semibold uppercase tracking-wider text-[#7c7c8e] sm:text-[0.75rem]">
                Categories
              </div>
              <div className="font-serif-display mt-1 text-[1.6rem] leading-none text-[#1a1a1a] sm:text-[2rem]">
                {stats.totalCategories}
              </div>
              <div className="mt-1 text-[0.75rem] text-[#54595d] sm:text-[0.82rem]">
                Domains covered
              </div>
            </div>
            <div className="stat-card !p-3 sm:!p-[1.1rem_1.25rem]">
              <div className="text-[0.7rem] font-semibold uppercase tracking-wider text-[#7c7c8e] sm:text-[0.75rem]">
                Skills
              </div>
              <div className="font-serif-display mt-1 text-[1.6rem] leading-none text-[#1a1a1a] sm:text-[2rem]">
                5,400<span className="text-[#ff4438]">+</span>
              </div>
              <div className="mt-1 text-[0.75rem] text-[#54595d] sm:text-[0.82rem]">
                From ClawHub
              </div>
            </div>
            <div className="stat-card !p-3 sm:!p-[1.1rem_1.25rem]">
              <div className="text-[0.7rem] font-semibold uppercase tracking-wider text-[#7c7c8e] sm:text-[0.75rem]">
                GitHub Stars
              </div>
              <div className="font-serif-display mt-1 text-[1.6rem] leading-none text-[#1a1a1a] sm:text-[2rem]">
                247<span className="text-[#7c7c8e] text-[1.1rem] sm:text-[1.4rem]">k+</span>
              </div>
              <div className="mt-1 text-[0.75rem] text-[#54595d] sm:text-[0.82rem]">
                openclaw/openclaw
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === MAIN CONTENT === */}
      <div className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* MAIN COLUMN */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            {/* Featured Agent */}
            <div className="wiki-box wiki-box-modern">
              <div className="wiki-box-header bg-gradient-to-r from-[#ffe4e0] via-[#fff0ec] to-[#fff8f5] !text-[#7a1a14]">
                <span className="text-[#c41e1e]">★</span> Featured agent
                <span className="ml-auto text-[0.7rem] font-medium uppercase tracking-wider text-[#c41e1e]/60">
                  From the encyclopedia
                </span>
              </div>
              <div className="wiki-box-body leading-relaxed">
                {featuredAgent ? (
                  <>
                    <div className="mb-3 flex items-start gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#fff5f3] to-[#ffe4e0] text-2xl shadow-sm ring-1 ring-[#f0c4bc]">
                        {getCategoryEmoji(featuredAgent.categorySlug)}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-serif-display text-[1.5rem] leading-tight text-[#1a1a1a]">
                          <AgentLink agent={featuredAgent} />
                        </h3>
                        <Link
                          href={`/categories/${featuredAgent.categorySlug}`}
                          className="text-[0.85rem] uppercase tracking-wider text-[#54595d] hover:text-[#ff4438]"
                        >
                          {featuredAgent.category}
                        </Link>
                      </div>
                    </div>
                    <p>
                      <strong>{featuredAgent.name}</strong> is an OpenClaw agent in the{" "}
                      <Link
                        href={`/categories/${featuredAgent.categorySlug}`}
                        className="text-[#0645ad] hover:underline"
                      >
                        {featuredAgent.category}
                      </Link>{" "}
                      category.
                      {featuredAgent.role && (
                        <> It functions as a <em>{featuredAgent.role.toLowerCase()}</em>.</>
                      )}
                    </p>
                    {featuredAgent.soulMd && (
                      <p className="mt-2 text-[0.95rem] text-[#54595d]">
                        {featuredAgent.soulMd
                          .split("\n")
                          .filter(
                            (l) =>
                              l.trim() &&
                              !l.startsWith("#") &&
                              !l.startsWith("name:") &&
                              !l.startsWith("role:") &&
                              !l.startsWith("version:") &&
                              !l.startsWith("---") &&
                              l.trim().length > 30
                          )
                          .slice(0, 2)
                          .join(" ")
                          .slice(0, 320)}
                        {featuredAgent.soulMd.length > 320 ? "…" : ""}
                      </p>
                    )}
                    <p className="mt-4">
                      <Link
                        href={`/agents/${featuredAgent.slug}`}
                        className="inline-flex items-center gap-1 text-[#0645ad] hover:underline font-medium"
                      >
                        Read full article
                        <span aria-hidden>→</span>
                      </Link>
                    </p>
                  </>
                ) : (
                  <p className="text-[#54595d]">No featured agent available.</p>
                )}
              </div>
            </div>

            {/* Browse by Category — visual grid */}
            <div className="wiki-box wiki-box-modern">
              <div className="wiki-box-header bg-gradient-to-r from-[#e8defe] via-[#f0e8ff] to-[#faf5ff] !text-[#4c1d95]">
                <span className="text-[#6d28d9]">▤</span> Browse by category
                <Link
                  href="/categories"
                  className="ml-auto text-[0.78rem] font-medium normal-case text-[#6d28d9] hover:underline"
                >
                  View all {categories.length} →
                </Link>
              </div>
              <div className="wiki-box-body">
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {topCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/categories/${cat.slug}`}
                      className="group flex items-center gap-2.5 rounded-lg border border-[#e5e7eb] bg-white px-3 py-2.5 transition-all hover:border-[#ff4438] hover:bg-gradient-to-br hover:from-white hover:to-[#fff5f3] hover:shadow-sm"
                    >
                      <span className="text-xl">{getCategoryEmoji(cat.slug)}</span>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[0.92rem] font-medium text-[#202122] group-hover:text-[#c41e1e]">
                          {cat.name}
                        </div>
                        <div className="text-[0.75rem] text-[#7c7c8e]">
                          {cat.count} agent{Number(cat.count) !== 1 ? "s" : ""}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick start */}
            <div className="wiki-box wiki-box-modern !border-[#1c1c28]">
              <div className="wiki-box-header bg-gradient-to-r from-[#1c1c28] to-[#0d0d12] !text-white !border-b-[#2a2a35]">
                <span className="text-[#ff4438]">$</span> Quick start
                <span className="ml-auto text-[0.7rem] font-medium uppercase tracking-wider text-[#7c7c8e]">
                  Get running in under a minute
                </span>
              </div>
              <div className="wiki-box-body !p-0">
                <div className="claw-terminal !rounded-none !border-0">
                  <div className="claw-terminal-header">
                    <span className="claw-terminal-dot bg-[#ff5f57]" />
                    <span className="claw-terminal-dot bg-[#febc2e]" />
                    <span className="claw-terminal-dot bg-[#28c840]" />
                    <span className="ml-2 text-[0.8rem] text-[#7c7c8e]">~/openclaw</span>
                  </div>
                  <div>
                    <span className="text-[#7c7c8e]"># Install OpenClaw on your machine</span>
                  </div>
                  <div className="mt-1">
                    <span className="text-[#ff7849]">$</span> <span className="text-[#7ce38b]">curl</span> -fsSL openclaw.ai/install <span className="text-[#7c7c8e]">|</span> sh
                  </div>
                  <div className="mt-3">
                    <span className="text-[#7c7c8e]"># Initialize a new agent</span>
                  </div>
                  <div className="mt-1">
                    <span className="text-[#ff7849]">$</span> <span className="text-[#7ce38b]">openclaw</span> init my-agent
                  </div>
                  <div className="mt-3">
                    <span className="text-[#7c7c8e]"># Install a skill from ClawHub</span>
                  </div>
                  <div className="mt-1">
                    <span className="text-[#ff7849]">$</span> <span className="text-[#7ce38b]">clawhub</span> install code-reviewer
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SIDEBAR */}
          <aside className="flex flex-col gap-6">
            {/* Did you know */}
            <div className="wiki-box wiki-box-modern">
              <div className="wiki-box-header bg-gradient-to-r from-[#e0f2e9] to-[#f0fff5] !text-[#0e5530]">
                <span className="text-[#1a7a3e]">?</span> Did you know…
              </div>
              <div className="wiki-box-body">
                <ul className="list-none space-y-2.5 pl-0">
                  {didYouKnow.map((agent) => (
                    <li key={agent.slug} className="flex gap-2 text-[0.92rem] leading-snug">
                      <span className="shrink-0 text-[#1a7a3e]">…</span>
                      <span>
                        that the{" "}
                        <AgentLink agent={agent} />{" "}
                        agent {agent.role.toLowerCase().startsWith("a") || agent.role.toLowerCase().startsWith("an") ? "is " : "serves as "}
                        <em>{agent.role.toLowerCase()}</em>?
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Agent directory */}
            <div className="wiki-box wiki-box-modern">
              <div className="wiki-box-header bg-gradient-to-r from-[#fff0d6] to-[#fff8ec] !text-[#7c3a05]">
                <span className="text-[#b54708]">≡</span> Agent directory
              </div>
              <div className="wiki-box-body">
                <ul className="list-none space-y-1.5 pl-0">
                  {recentAgents.map((agent) => (
                    <li key={agent.slug} className="border-b border-[#f0f0f5] pb-1.5 last:border-0 last:pb-0">
                      <AgentLink agent={agent} />
                      {agent.role && (
                        <div className="text-[0.82rem] text-[#7c7c8e] leading-snug">
                          {agent.role.length > 55 ? agent.role.slice(0, 55) + "…" : agent.role}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 border-t border-[#eaecf0] pt-3">
                  <Link href="/agents" className="text-[#0645ad] hover:underline font-medium">
                    Browse all {stats.totalAgents} agents →
                  </Link>
                </p>
              </div>
            </div>

            {/* About OpenClaw */}
            <div className="wiki-box wiki-box-modern">
              <div className="wiki-box-header bg-gradient-to-r from-[#cef2ed] to-[#e8fffb] !text-[#0d4f52]">
                <span className="text-[#0d7377]">ⓘ</span> About OpenClaw
              </div>
              <div className="wiki-box-body leading-relaxed text-[0.92rem]">
                <p>
                  <strong>
                    <Link href="https://openclaw.ai" className="text-[#0645ad] hover:underline">
                      OpenClaw
                    </Link>
                  </strong>{" "}
                  is the most popular open-source personal AI agent framework. It runs on your machine
                  and connects through messaging apps you already use.
                </p>
                <div className="mt-3 space-y-1.5 text-[0.88rem]">
                  <div className="flex justify-between border-b border-[#f0f0f5] pb-1">
                    <span className="text-[#54595d]">First released</span>
                    <span className="font-medium text-[#1a1a1a]">Nov 2025</span>
                  </div>
                  <div className="flex justify-between border-b border-[#f0f0f5] pb-1">
                    <span className="text-[#54595d]">License</span>
                    <span className="font-medium text-[#1a1a1a]">Open Source</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#54595d]">Channels</span>
                    <span className="font-medium text-[#1a1a1a]">12+</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Bottom portal pill row */}
        <div className="mt-10 rounded-xl border border-[#e1e4e8] bg-gradient-to-br from-white to-[#fafbfc] p-5 shadow-sm">
          <div className="mb-3 flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-[#ff4438] shadow-[0_0_6px_rgba(255,68,56,0.6)]" />
            <p className="text-[0.85rem] font-semibold uppercase tracking-wider text-[#54595d]">
              All categories
            </p>
            <span className="ml-auto text-[0.78rem] text-[#7c7c8e]">
              {categories.length} portals
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <Link key={cat.slug} href={`/categories/${cat.slug}`} className="cat-pill">
                <span>{getCategoryEmoji(cat.slug)}</span>
                <span>{cat.name}</span>
                <span className="text-[0.72rem] text-[#a0a4a8]">{cat.count}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
