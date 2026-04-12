import { Metadata } from "next";
import Link from "next/link";
import { getAllCategories } from "@/lib/categories";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse OpenClaw agents by category.",
};

export const revalidate = 3600;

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

export default async function CategoriesPage() {
  const categories = await getAllCategories();
  const totalAgents = categories.reduce((sum, c) => sum + Number(c.count), 0);

  return (
    <div className="flex flex-1 flex-col">
      <div className="border-b border-[#eaecf0] bg-gradient-to-b from-[#fafbfc] to-white">
        <div className="mx-auto max-w-[1200px] px-4 pt-5 pb-3">
          <nav className="mb-2 flex items-center gap-1.5 text-[0.85rem] text-[#7c7c8e]">
            <Link href="/" className="hover:text-[#ff4438]">Home</Link>
            <span>/</span>
            <span className="text-[#202122]">Categories</span>
          </nav>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6">
        <h1 className="font-serif-display mb-2 border-b border-[#c8ccd1] pb-2 text-[1.8rem] sm:text-[2.4rem] font-medium leading-tight text-[#1a1a1a]">
          Categories
        </h1>
        <p className="mb-6 text-[0.95rem] text-[#54595d]">
          WikiClaw organizes its <strong>{totalAgents}</strong> agents into{" "}
          <strong>{categories.length}</strong> categories. Each category groups related agents by function and domain.
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="group relative flex items-start gap-3 overflow-hidden rounded-xl border border-[#e1e4e8] bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-[#ff4438] hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#fff5f3] to-[#ffe4e0] text-2xl ring-1 ring-[#f0c4bc]">
                {getEmoji(cat.slug)}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-serif-display text-[1.15rem] font-semibold leading-tight text-[#1a1a1a] group-hover:text-[#c41e1e]">
                  {cat.name}
                </h3>
                <p className="mt-0.5 text-[0.85rem] text-[#7c7c8e]">
                  {cat.count} agent{Number(cat.count) !== 1 ? "s" : ""} in this category
                </p>
              </div>
              <span className="self-center text-[#ff4438] opacity-0 transition-opacity group-hover:opacity-100">
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
