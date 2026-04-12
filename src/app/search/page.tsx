import { Metadata } from "next";
import Link from "next/link";
import { searchAgents } from "@/lib/agents";
import SearchBar from "@/components/search/SearchBar";

interface PageProps {
  searchParams: Promise<{ q?: string }>;
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { q } = await searchParams;
  return {
    title: q ? `Search results for "${q}"` : "Search",
  };
}

export default async function SearchPage({ searchParams }: PageProps) {
  const { q } = await searchParams;
  const query = q || "";
  const results = query ? await searchAgents(query) : [];

  return (
    <div className="flex flex-1 flex-col">
      <div className="border-b border-[#eaecf0] bg-gradient-to-b from-[#fafbfc] to-white">
        <div className="mx-auto max-w-[1200px] px-4 pt-5 pb-3">
          <nav className="mb-2 flex items-center gap-1.5 text-[0.85rem] text-[#7c7c8e]">
            <Link href="/" className="hover:text-[#ff4438]">Home</Link>
            <span>/</span>
            <span className="text-[#202122]">Search</span>
          </nav>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6">
        <h1 className="font-serif-display mb-3 break-words border-b border-[#c8ccd1] pb-2 text-[1.8rem] font-medium leading-tight text-[#1a1a1a] sm:text-[2.4rem]">
          {query ? `Search results` : "Search"}
        </h1>

        <div className="mb-5 max-w-lg">
          <SearchBar defaultValue={query} placeholder="Search WikiClaw..." />
        </div>

        {query ? (
          <>
            {results.length > 0 ? (
              <>
                <p className="mb-4 text-[0.95rem] text-[#54595d]">
                  Showing <strong>{results.length}</strong> result{results.length !== 1 ? "s" : ""} for{" "}
                  <strong>&ldquo;{query}&rdquo;</strong>
                </p>

                <div className="space-y-5">
                  {results.map((agent) => (
                    <div key={agent.slug} className="border-b border-[#eaecf0] pb-4 last:border-0">
                      <h3 className="text-[1.1rem]">
                        <Link
                          href={`/agents/${agent.slug}`}
                          className="break-words text-[#0645ad] font-medium hover:underline"
                        >
                          {agent.name}
                        </Link>
                      </h3>
                      <p className="mt-1 text-[0.92rem] text-[#54595d]">
                        {agent.role
                          ? agent.role.length > 200
                            ? agent.role.slice(0, 200) + "…"
                            : agent.role
                          : `An OpenClaw agent in the ${agent.category} category.`}
                      </p>
                      <p className="mt-1 text-[0.85rem] text-[#72777d]">
                        Category:{" "}
                        <Link
                          href={`/categories/${agent.categorySlug}`}
                          className="text-[#0645ad] hover:underline"
                        >
                          {agent.category}
                        </Link>
                      </p>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="py-4">
                <p className="text-base text-[#202122]">
                  There were no results matching the query <strong>&ldquo;{query}&rdquo;</strong>.
                </p>
                <h2 className="wiki-heading wiki-heading-2 mt-4">Suggestions</h2>
                <ul className="list-disc pl-5 text-[0.95rem] space-y-1 text-[#54595d] marker:text-[#a2a9b1]">
                  <li>Make sure that all words are spelled correctly.</li>
                  <li>Try different keywords.</li>
                  <li>Try more general keywords.</li>
                  <li>
                    <Link href="/agents" className="text-[#0645ad] hover:underline">
                      Browse all agents
                    </Link>{" "}
                    or{" "}
                    <Link href="/categories" className="text-[#0645ad] hover:underline">
                      categories
                    </Link>{" "}
                    instead.
                  </li>
                </ul>
              </div>
            )}
          </>
        ) : (
          <p className="text-[0.95rem] text-[#54595d]">
            Enter a search query above to find agents in the WikiClaw encyclopedia.
          </p>
        )}
      </div>
    </div>
  );
}
