"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function HeroSearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  }

  return (
    <form onSubmit={handleSearch} className="relative">
      <div className="claw-dark-card flex items-center gap-2 p-1.5 shadow-[0_8px_32px_rgba(255,68,56,0.15)]">
        <svg
          className="ml-2.5 h-5 w-5 text-[#7c7c8e]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          placeholder="Search agents, skills, plugins..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-10 flex-1 bg-transparent text-[15px] text-white placeholder-[#5a5a6e] focus:outline-none"
        />
        <button type="submit" className="claw-btn !text-[14px]">
          Search
        </button>
      </div>
    </form>
  );
}
