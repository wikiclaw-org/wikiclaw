import Link from "next/link";
import Image from "next/image";
import { Agent } from "@/lib/types";

export default function AgentInfobox({ agent }: { agent: Agent }) {
  return (
    <div className="wiki-infobox">
      {/* Top header bar with mascot */}
      <div className="wiki-infobox-header flex items-center justify-center gap-2">
        <Image src="/logo-mark.png" alt="" width={26} height={26} className="shrink-0" />
        <span className="break-words">{agent.name}</span>
      </div>
      {agent.role && (
        <div className="wiki-infobox-subheader">{agent.role}</div>
      )}
      <table>
        <tbody>
          <tr>
            <th>Category</th>
            <td>
              <Link href={`/categories/${agent.categorySlug}`} className="text-[#0645ad] hover:underline">
                {agent.category}
              </Link>
            </td>
          </tr>
          <tr>
            <th>Agent ID</th>
            <td><code className="text-[0.85rem] bg-[#f0f0f5] px-1.5 py-0.5 rounded text-[#202122]">{agent.id}</code></td>
          </tr>
          <tr>
            <th>Source</th>
            <td>
              <Link
                href={`https://github.com/mergisi/awesome-openclaw-agents/blob/main/${agent.path}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0645ad] hover:underline"
              >
                SOUL.md
              </Link>
              {" "}
              <span className="text-[0.8rem] text-[#54595d]">(GitHub)</span>
            </td>
          </tr>
          <tr>
            <th>Framework</th>
            <td>
              <Link href="https://openclaw.ai" className="text-[#0645ad] hover:underline">
                OpenClaw
              </Link>
            </td>
          </tr>
        </tbody>
      </table>
      {/* Deploy CTA button */}
      {agent.deployUrl && (
        <div className="border-t border-[#a2a9b1] bg-gradient-to-b from-[#1c1c28] to-[#0d0d12] p-3">
          <Link
            href={agent.deployUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="claw-btn block text-center !text-[13px]"
          >
            ▸ Deploy this agent
          </Link>
          <p className="mt-1.5 text-center text-[0.72rem] text-[#7c7c8e]">
            Opens crewclaw.com in new tab
          </p>
        </div>
      )}
    </div>
  );
}
