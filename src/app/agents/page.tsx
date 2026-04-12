import { Metadata } from "next";
import Link from "next/link";
import { getAllAgents } from "@/lib/agents";
import { getAllCategories } from "@/lib/categories";
import AgentsListClient from "./AgentsListClient";

export const metadata: Metadata = {
  title: "All agents",
  description: "Browse all OpenClaw agents — AI-powered assistants for every use case.",
};

export const revalidate = 3600;

export default async function AgentsPage() {
  const [agents, categories] = await Promise.all([getAllAgents(), getAllCategories()]);

  return (
    <div className="flex flex-1 flex-col">
      <div className="border-b border-[#eaecf0] bg-gradient-to-b from-[#fafbfc] to-white">
        <div className="mx-auto max-w-[1200px] px-4 pt-5 pb-3">
          <nav className="mb-2 flex items-center gap-1.5 text-[0.85rem] text-[#7c7c8e]">
            <Link href="/" className="hover:text-[#ff4438]">Home</Link>
            <span>/</span>
            <span className="text-[#202122]">Agents</span>
          </nav>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6">
        <h1 className="font-serif-display mb-2 border-b border-[#c8ccd1] pb-2 text-[1.8rem] sm:text-[2.4rem] font-medium leading-tight text-[#1a1a1a]">
          All agents
        </h1>
        <p className="mb-5 text-[0.95rem] text-[#54595d]">
          This page lists all <strong>{agents.length}</strong> agents in the WikiClaw encyclopedia,
          organized across {categories.length} categories. Use the filter to narrow results, or{" "}
          <Link href="/categories" className="text-[#0645ad] hover:underline">
            browse by category
          </Link>
          .
        </p>
        <AgentsListClient agents={agents} categories={categories} />
      </div>
    </div>
  );
}
