"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Agent, Category } from "@/lib/types";

interface AgentsListClientProps {
  agents: Agent[];
  categories: Category[];
}

export default function AgentsListClient({ agents, categories }: AgentsListClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let result = agents;
    if (selectedCategory) {
      result = result.filter((a) => a.categorySlug === selectedCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.role.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
      );
    }
    return result;
  }, [agents, selectedCategory, search]);

  // Group by first letter
  const grouped = useMemo(() => {
    const map = new Map<string, Agent[]>();
    for (const agent of filtered) {
      const letter = agent.name[0].toUpperCase();
      if (!map.has(letter)) map.set(letter, []);
      map.get(letter)!.push(agent);
    }
    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [filtered]);

  return (
    <div>
      {/* Filter bar */}
      <div className="mb-4 rounded-lg border border-[#e1e4e8] bg-gradient-to-br from-white to-[#fafbfc] p-3 shadow-sm">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          <div className="flex flex-1 items-center gap-2 sm:flex-initial">
            <label className="hidden text-sm font-medium text-[#54595d] sm:inline">Search:</label>
            <input
              type="text"
              placeholder="Filter agents..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-[34px] w-full rounded-md border border-[#d4d7da] bg-white px-3 text-sm text-gray-900 placeholder-gray-400 focus:border-[#ff4438] focus:outline-none focus:ring-1 focus:ring-[#ff4438]/20 sm:w-[200px]"
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="hidden text-sm font-medium text-[#54595d] sm:inline">Category:</label>
            <select
              value={selectedCategory || ""}
              onChange={(e) => setSelectedCategory(e.target.value || null)}
              className="h-[34px] w-full rounded-md border border-[#d4d7da] bg-white px-2 text-sm text-gray-900 focus:border-[#ff4438] focus:outline-none focus:ring-1 focus:ring-[#ff4438]/20 sm:w-auto"
            >
              <option value="">All categories</option>
              {categories.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name} ({cat.count})
                </option>
              ))}
            </select>
          </div>
          <span className="text-[0.85rem] text-[#72777d] sm:ml-auto">
            <strong className="text-[#1a1a1a]">{filtered.length}</strong> of {agents.length} agents
          </span>
        </div>
      </div>

      {/* Alphabetical index */}
      {grouped.length > 0 && (
        <div className="mb-4 flex flex-wrap justify-center gap-1.5 text-[0.95rem]">
          {grouped.map(([letter]) => (
            <a
              key={letter}
              href={`#letter-${letter}`}
              className="inline-flex h-7 w-7 items-center justify-center rounded font-mono text-[0.82rem] text-[#0645ad] transition-colors hover:bg-[#fff5f3] hover:text-[#ff4438]"
            >
              {letter}
            </a>
          ))}
        </div>
      )}

      {/* Agent listings by letter */}
      {grouped.length === 0 ? (
        <p className="py-6 text-center text-[0.95rem] text-[#54595d] italic">
          No agents found matching your criteria.
        </p>
      ) : (
        <div>
          {grouped.map(([letter, letterAgents]) => (
            <div key={letter} id={`letter-${letter}`} className="mb-3">
              <h3 className="font-serif-display mb-1.5 border-b border-[#eaecf0] pb-1 text-[1.25rem] font-semibold text-[#1a1a1a]">
                {letter}
              </h3>
              <ul className="columns-1 sm:columns-2 lg:columns-3 list-disc pl-5 text-[0.95rem] space-y-0.5 marker:text-[#a2a9b1]">
                {letterAgents.map((agent) => (
                  <li key={agent.slug} className="break-inside-avoid">
                    <Link
                      href={`/agents/${agent.slug}`}
                      className="text-[#0645ad] hover:underline"
                    >
                      {agent.name}
                    </Link>
                    <span className="text-[0.88rem] text-[#72777d]"> ({agent.category})</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
