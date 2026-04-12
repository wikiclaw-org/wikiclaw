import Link from "next/link";
import { Agent } from "@/lib/types";
import CategoryBadge from "@/components/categories/CategoryBadge";

export default function AgentCard({ agent }: { agent: Agent }) {
  return (
    <Link
      href={`/agents/${agent.slug}`}
      className="group flex flex-col rounded-lg border border-gray-200 bg-white p-4 transition-all hover:border-gray-300 hover:shadow-sm"
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <h3 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
          {agent.name}
        </h3>
        <CategoryBadge category={agent.category} categorySlug={agent.categorySlug} small />
      </div>
      {agent.role && (
        <p className="mt-auto text-sm leading-relaxed text-gray-500 line-clamp-2">
          {agent.role}
        </p>
      )}
    </Link>
  );
}
