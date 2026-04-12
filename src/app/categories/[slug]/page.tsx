import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getCategoryBySlug, getAllCategories } from "@/lib/categories";
import { getAgentsByCategory } from "@/lib/agents";

export const revalidate = 3600;

interface PageProps {
  params: Promise<{ slug: string }>;
}

const categoryEmojis: Record<string, string> = {
  business: "💼", creative: "🎨", data: "📊", education: "🎓", engineering: "⚙️",
  finance: "💰", healthcare: "🏥", legal: "⚖️", marketing: "📣", operations: "🔧",
  productivity: "✅", research: "🔬", sales: "💵", security: "🔒", support: "💬",
  writing: "✍️", coding: "💻", design: "🎨", communication: "📨", development: "💻",
  devops: "🚀", ai: "🤖", social: "👥", travel: "✈️", food: "🍔", health: "❤️",
};
function getEmoji(slug: string): string {
  if (categoryEmojis[slug]) return categoryEmojis[slug];
  const firstWord = slug.split("-")[0];
  return categoryEmojis[firstWord] || "📁";
}

export async function generateStaticParams() {
  const categories = await getAllCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: "Category not found" };
  const description = `Browse ${category.count} OpenClaw agents in the ${category.name} category on WikiClaw.`;
  return {
    title: `Category: ${category.name}`,
    description,
    openGraph: {
      title: `${category.name} agents — WikiClaw`,
      description,
    },
    alternates: {
      canonical: `/categories/${slug}`,
    },
  };
}

export default async function CategoryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const agents = await getAgentsByCategory(slug);

  return (
    <div className="flex flex-1 flex-col">
      <div className="border-b border-[#eaecf0] bg-gradient-to-b from-[#fafbfc] to-white">
        <div className="mx-auto max-w-[1200px] px-4 pt-5 pb-3">
          <nav className="mb-2 flex items-center gap-1.5 text-[0.85rem] text-[#7c7c8e]">
            <Link href="/" className="hover:text-[#ff4438]">Home</Link>
            <span>/</span>
            <Link href="/categories" className="hover:text-[#ff4438]">Categories</Link>
            <span>/</span>
            <span className="text-[#202122]">{category.name}</span>
          </nav>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6">
        {/* Category header card */}
        <div className="mb-5 flex items-center gap-4 rounded-xl border border-[#e1e4e8] bg-gradient-to-br from-white to-[#fafbfc] p-5 shadow-sm">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#fff5f3] to-[#ffe4e0] text-3xl ring-1 ring-[#f0c4bc]">
            {getEmoji(slug)}
          </div>
          <div className="flex-1">
            <div className="text-[0.78rem] font-semibold uppercase tracking-wider text-[#7c7c8e]">
              Category
            </div>
            <h1 className="font-serif-display mt-0.5 text-[2rem] font-medium leading-tight text-[#1a1a1a]">
              {category.name}
            </h1>
            <p className="mt-1 text-[0.92rem] text-[#54595d]">
              <strong>{agents.length}</strong> agent{agents.length !== 1 ? "s" : ""} in this category.{" "}
              <Link href="/categories" className="text-[#0645ad] hover:underline">
                All categories
              </Link>
              {" · "}
              <Link href="/agents" className="text-[#0645ad] hover:underline">
                All agents
              </Link>
            </p>
          </div>
        </div>

        <h2 className="wiki-heading wiki-heading-2">
          Pages in category &ldquo;{category.name}&rdquo;
        </h2>
        <p className="mb-4 text-[0.95rem] text-[#54595d]">
          The following {agents.length} page{agents.length !== 1 ? "s are" : " is"} in this category.
        </p>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8">
          {(() => {
            const grouped = new Map<string, typeof agents>();
            for (const agent of agents) {
              const letter = agent.name[0].toUpperCase();
              if (!grouped.has(letter)) grouped.set(letter, []);
              grouped.get(letter)!.push(agent);
            }
            const sorted = Array.from(grouped.entries()).sort(([a], [b]) => a.localeCompare(b));

            return sorted.map(([letter, letterAgents]) => (
              <div key={letter} className="mb-4 break-inside-avoid">
                <h3 className="font-serif-display text-[1.15rem] font-semibold text-[#1a1a1a] border-b border-[#eaecf0] pb-1 mb-1.5">
                  {letter}
                </h3>
                <ul className="list-disc pl-5 text-[0.95rem] space-y-1 marker:text-[#a2a9b1]">
                  {letterAgents.map((agent) => (
                    <li key={agent.slug}>
                      <Link
                        href={`/agents/${agent.slug}`}
                        className="text-[#0645ad] hover:underline"
                      >
                        {agent.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ));
          })()}
        </div>

        {/* Category bar at bottom */}
        <div className="mt-8 rounded-lg border border-[#e1e4e8] bg-gradient-to-br from-white to-[#fafbfc] px-4 py-3 text-[0.9rem] shadow-sm">
          <span className="text-[0.75rem] font-semibold uppercase tracking-wider text-[#7c7c8e]">Categories</span>
          <div className="mt-1">
            <Link href="/categories" className="text-[#0645ad] hover:underline">
              All categories
            </Link>
            <span className="text-[#a2a9b1]"> · </span>
            <Link href="/agents" className="text-[#0645ad] hover:underline">
              All agents
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
