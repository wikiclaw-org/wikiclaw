import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-[#c8ccd1] bg-gradient-to-b from-[#fafbfc] to-[#f3f5f7]">
      <div className="mx-auto max-w-[1200px] px-4 py-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          {/* Brand column */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <Image src="/logo-mark.png" alt="" width={36} height={36} />
              <div>
                <div className="font-serif-display text-[18px] font-medium leading-none text-[#1a1a1a]">
                  Wiki<span className="bg-gradient-to-br from-[#ff7849] to-[#c41e1e] bg-clip-text text-transparent">Claw</span>
                </div>
                <div className="mt-0.5 text-[10px] uppercase tracking-[0.12em] text-[#7c7c8e]">
                  The OpenClaw Encyclopedia
                </div>
              </div>
            </Link>
            <p className="mt-3 max-w-md text-[0.88rem] leading-relaxed text-[#54595d]">
              A community-maintained wiki documenting the OpenClaw AI agent ecosystem.
              Open source and free to contribute.
            </p>

            {/* Social buttons */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <a
                href={siteConfig.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#1a1a1a] bg-[#1a1a1a] px-3 py-1.5 text-[0.85rem] font-medium text-white transition-all hover:bg-[#000000]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                </svg>
                Star on GitHub
              </a>
              <a
                href={siteConfig.links.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#1a1a1a] bg-white px-3 py-1.5 text-[0.85rem] font-medium text-[#1a1a1a] transition-all hover:bg-[#1a1a1a] hover:text-white"
              >
                <svg className="h-[14px] w-[14px]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                Follow on X
              </a>
            </div>
          </div>

          {/* Browse column */}
          <div>
            <h4 className="mb-2 text-[0.78rem] font-semibold uppercase tracking-wider text-[#7c7c8e]">
              Browse
            </h4>
            <ul className="space-y-1.5 text-[0.9rem]">
              <li>
                <Link href="/" className="text-[#0645ad] hover:underline">
                  Main page
                </Link>
              </li>
              <li>
                <Link href="/agents" className="text-[#0645ad] hover:underline">
                  All agents
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-[#0645ad] hover:underline">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/search" className="text-[#0645ad] hover:underline">
                  Search
                </Link>
              </li>
            </ul>
          </div>

          {/* External column */}
          <div>
            <h4 className="mb-2 text-[0.78rem] font-semibold uppercase tracking-wider text-[#7c7c8e]">
              OpenClaw
            </h4>
            <ul className="space-y-1.5 text-[0.9rem]">
              <li>
                <Link href={siteConfig.links.openClaw} className="text-[#0645ad] hover:underline">
                  Official website ↗
                </Link>
              </li>
              <li>
                <Link href={siteConfig.links.docs} className="text-[#0645ad] hover:underline">
                  Documentation ↗
                </Link>
              </li>
              <li>
                <Link href={siteConfig.links.openClawGithub} className="text-[#0645ad] hover:underline">
                  GitHub ↗
                </Link>
              </li>
              <li>
                <Link href={siteConfig.links.clawHub} className="text-[#0645ad] hover:underline">
                  ClawHub ↗
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-7 flex flex-col items-center justify-between gap-2 border-t border-[#e5e7eb] pt-4 text-[0.78rem] text-[#7c7c8e] md:flex-row">
          <span>WikiClaw — Content sourced from the OpenClaw community.</span>
          <span>Not affiliated with Wikipedia or the Wikimedia Foundation.</span>
        </div>
      </div>
    </footer>
  );
}
