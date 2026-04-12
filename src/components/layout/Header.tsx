"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/config/site";

const tabs = [
  { href: "/", label: "Main Page" },
  { href: "/agents", label: "Agents" },
  { href: "/categories", label: "Categories" },
];

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      setQuery("");
      setMobileSearchOpen(false);
    }
  }

  return (
    <header className="border-b border-[#c8ccd1] bg-white">
      {/* thin red accent strip */}
      <div className="h-[3px] bg-gradient-to-r from-[#ff4438] via-[#ff7849] to-transparent" />

      <div className="mx-auto max-w-[1200px] px-4">
        <div className="flex items-center justify-between gap-3 pt-3 pb-3 sm:pt-4">
          {/* Logo: mascot + wordmark */}
          <Link href="/" className="group flex items-center gap-2.5 sm:gap-3 min-w-0">
            <Image
              src="/logo-mark.png"
              alt="WikiClaw mascot"
              width={48}
              height={48}
              className="shrink-0 transition-transform group-hover:-rotate-6 group-hover:scale-105 sm:h-[52px] sm:w-[52px]"
              priority
            />
            <div className="min-w-0">
              <div className="font-serif-display text-[22px] sm:text-[26px] font-medium leading-none tracking-tight text-[#1a1a1a]">
                Wiki<span className="bg-gradient-to-br from-[#ff7849] to-[#c41e1e] bg-clip-text text-transparent">Claw</span>
              </div>
              <div className="mt-1 truncate text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#7c7c8e]">
                The OpenClaw Encyclopedia
              </div>
            </div>
          </Link>

          {/* Desktop search */}
          <form onSubmit={handleSearch} className="hidden items-center gap-2 md:flex">
            <div className="relative">
              <svg
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9ca3af]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search WikiClaw"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="h-[36px] w-[240px] rounded-md border border-[#d4d7da] bg-white pl-9 pr-3 text-[14px] text-gray-900 placeholder-gray-400 transition-colors focus:border-[#ff4438] focus:outline-none focus:ring-2 focus:ring-[#ff4438]/15 lg:w-[300px]"
              />
            </div>
            <button
              type="submit"
              className="flex h-[36px] items-center justify-center rounded-md border border-[#c41e1e] bg-gradient-to-b from-[#ff5a4a] to-[#ff4438] px-4 text-[13px] font-medium text-white shadow-[0_2px_8px_rgba(255,68,56,0.28),inset_0_1px_0_rgba(255,255,255,0.25)] transition-all hover:shadow-[0_4px_16px_rgba(255,68,56,0.4),inset_0_1px_0_rgba(255,255,255,0.3)]"
            >
              Search
            </button>
          </form>

          {/* Social links — always visible */}
          <div className="flex items-center gap-1.5">
            <a
              href={siteConfig.links.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WikiClaw on GitHub"
              title="Star us on GitHub"
              className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#d4d7da] bg-white text-[#24292f] transition-all hover:border-[#1a1a1a] hover:bg-[#fafbfc] hover:text-black sm:h-[36px] sm:w-[36px]"
            >
              <svg className="h-[18px] w-[18px] sm:h-[17px] sm:w-[17px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
            </a>
            <a
              href={siteConfig.links.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WikiClaw on X (Twitter)"
              title="Follow on X"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#d4d7da] bg-white text-[#24292f] transition-all hover:border-[#1a1a1a] hover:bg-[#fafbfc] hover:text-black sm:h-[36px] sm:w-[36px]"
            >
              <svg className="h-[16px] w-[16px] sm:h-[15px] sm:w-[15px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>

          {/* Mobile search toggle */}
          <button
            onClick={() => setMobileSearchOpen((s) => !s)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#d4d7da] bg-white text-[#54595d] md:hidden"
            aria-label="Toggle search"
          >
            {mobileSearchOpen ? (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile search panel */}
        {mobileSearchOpen && (
          <form onSubmit={handleSearch} className="mb-3 flex items-center gap-2 md:hidden">
            <div className="relative flex-1">
              <svg
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9ca3af]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search WikiClaw"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
                className="h-[40px] w-full rounded-md border border-[#d4d7da] bg-white pl-9 pr-3 text-[15px] text-gray-900 placeholder-gray-400 focus:border-[#ff4438] focus:outline-none focus:ring-2 focus:ring-[#ff4438]/15"
              />
            </div>
            <button
              type="submit"
              className="flex h-[40px] items-center justify-center rounded-md border border-[#c41e1e] bg-gradient-to-b from-[#ff5a4a] to-[#ff4438] px-4 text-[14px] font-medium text-white"
            >
              Go
            </button>
          </form>
        )}

        {/* Tab navigation */}
        <nav className="flex gap-0.5 overflow-x-auto border-b-0">
          {tabs.map((tab) => {
            const isActive =
              tab.href === "/"
                ? pathname === "/"
                : pathname.startsWith(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`relative shrink-0 px-3 py-2 text-[14px] transition-colors sm:px-4 ${
                  isActive
                    ? "z-10 -mb-px rounded-t-md border border-b-white border-[#c8ccd1] border-t-[2px] border-t-[#ff4438] bg-white font-semibold text-[#1a1a1a]"
                    : "text-[#0645ad] hover:bg-[#fafbfc] hover:text-[#0b0080]"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
