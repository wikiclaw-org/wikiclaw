"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface SearchBarProps {
  defaultValue?: string;
  placeholder?: string;
}

export default function SearchBar({
  defaultValue = "",
  placeholder = "Search WikiClaw",
}: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(defaultValue);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  }

  return (
    <form onSubmit={handleSearch} className="flex items-center gap-2">
      <input
        type="text"
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="h-[32px] flex-1 rounded-sm border border-[#a2a9b1] bg-white px-2.5 text-[15px] text-gray-900 placeholder-gray-400 focus:border-[#36c] focus:outline-none"
      />
      <button
        type="submit"
        className="flex h-[32px] items-center justify-center rounded-sm border border-[#a2a9b1] bg-[#f8f9fa] px-4 text-[13px] font-medium text-gray-600 hover:bg-[#eaecf0]"
      >
        Search
      </button>
    </form>
  );
}
