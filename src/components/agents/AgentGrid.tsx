import { Agent } from "@/lib/types";
import AgentCard from "./AgentCard";

export default function AgentGrid({ agents }: { agents: Agent[] }) {
  if (!agents.length) {
    return (
      <div className="rounded-lg border border-dashed border-gray-300 py-12 text-center text-sm text-gray-500">
        No agents found.
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {agents.map((agent) => (
        <AgentCard key={agent.slug} agent={agent} />
      ))}
    </div>
  );
}
