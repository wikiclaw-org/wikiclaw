import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllAgents, getAgentBySlug, getAgentsByCategory } from "@/lib/agents";
import AgentInfobox from "@/components/agents/AgentInfobox";
import MarkdownRenderer from "@/components/content/MarkdownRenderer";

export const revalidate = 3600;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const agents = await getAllAgents();
  return agents.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const agent = await getAgentBySlug(slug);
  if (!agent) return { title: "Agent not found" };
  const description = agent.role || `${agent.name} — an OpenClaw agent in the ${agent.category} category.`;
  return {
    title: agent.name,
    description,
    openGraph: {
      title: `${agent.name} — WikiClaw`,
      description,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${agent.name} — WikiClaw`,
      description,
    },
    alternates: {
      canonical: `/agents/${agent.slug}`,
    },
  };
}

function parseSoulMdSections(content: string) {
  const sections: { title: string; id: string; content: string }[] = [];
  const lines = content.split("\n");
  let currentTitle = "";
  let currentId = "";
  let currentContent: string[] = [];

  for (const line of lines) {
    const h2Match = line.match(/^##\s+(.+)/);
    if (h2Match) {
      if (currentTitle) {
        sections.push({ title: currentTitle, id: currentId, content: currentContent.join("\n").trim() });
      }
      currentTitle = h2Match[1];
      currentId = currentTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      currentContent = [];
    } else {
      currentContent.push(line);
    }
  }
  if (currentTitle) {
    sections.push({ title: currentTitle, id: currentId, content: currentContent.join("\n").trim() });
  }
  return sections;
}

export default async function AgentDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const agent = await getAgentBySlug(slug);
  if (!agent) notFound();

  const relatedAgents = await getAgentsByCategory(agent.categorySlug);
  const seeAlso = relatedAgents.filter((a) => a.slug !== agent.slug).slice(0, 8);
  const sections = agent.soulMd ? parseSoulMdSections(agent.soulMd) : [];

  // Build intro text from first non-heading, non-metadata lines of SOUL.md
  let introText = "";
  if (agent.soulMd) {
    const lines = agent.soulMd.split("\n");
    for (const line of lines) {
      const trimmed = line.trim();
      if (
        trimmed &&
        !trimmed.startsWith("#") &&
        !trimmed.startsWith("name:") &&
        !trimmed.startsWith("role:") &&
        !trimmed.startsWith("version:") &&
        !trimmed.startsWith("---") &&
        trimmed.length > 20
      ) {
        introText = trimmed;
        break;
      }
    }
  }

  return (
    <div className="flex flex-1 flex-col">
      {/* Compact dark accent strip */}
      <div className="border-b border-[#eaecf0] bg-gradient-to-b from-[#fafbfc] to-white">
        <div className="mx-auto max-w-[1200px] px-4 pt-5 pb-3">
          <nav className="mb-2 flex items-center gap-1.5 text-[0.85rem] text-[#7c7c8e]">
            <Link href="/" className="hover:text-[#ff4438]">Home</Link>
            <span>/</span>
            <Link href="/agents" className="hover:text-[#ff4438]">Agents</Link>
            <span>/</span>
            <Link href={`/categories/${agent.categorySlug}`} className="hover:text-[#ff4438]">
              {agent.category}
            </Link>
            <span>/</span>
            <span className="text-[#202122]">{agent.name}</span>
          </nav>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6">
      {/* Article title */}
      <h1 className="font-serif-display mb-2 break-words border-b border-[#c8ccd1] pb-2 text-[1.8rem] font-medium leading-tight text-[#1a1a1a] sm:text-[2.4rem]">
        {agent.name}
      </h1>

      {/* Hatnote */}
      <div className="wiki-hatnote">
        This article is about the OpenClaw agent. For the{" "}
        <Link href={`/categories/${agent.categorySlug}`} className="text-[#0645ad] hover:underline">
          {agent.category}
        </Link>{" "}
        category, see{" "}
        <Link href={`/categories/${agent.categorySlug}`} className="text-[#0645ad] hover:underline">
          {agent.category} agents
        </Link>
        .
      </div>

      {/* Infobox floats right */}
      <AgentInfobox agent={agent} />

      {/* Intro paragraph (before TOC, like Wikipedia) */}
      <p className="mb-3 text-base leading-relaxed text-[#202122]">
        <strong>{agent.name}</strong> is an{" "}
        <Link href="https://openclaw.ai" className="text-[#0645ad] hover:underline">
          OpenClaw
        </Link>{" "}
        agent in the{" "}
        <Link href={`/categories/${agent.categorySlug}`} className="text-[#0645ad] hover:underline">
          {agent.category}
        </Link>{" "}
        category.
        {agent.role && (
          <> It functions as a <em>{agent.role.toLowerCase()}</em>.</>
        )}
        {introText && (
          <> {introText}</>
        )}
      </p>

      {/* Table of Contents */}
      {sections.length > 1 && (
        <div className="wiki-toc">
          <div className="wiki-toc-title">Contents</div>
          <ol>
            {sections.map((section, i) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="text-[#0645ad] hover:underline">
                  <span className="mr-1 text-[#202122]">{i + 1}</span> {section.title}
                </a>
              </li>
            ))}
            <li>
              <a href="#soul-md" className="text-[#0645ad] hover:underline">
                <span className="mr-1 text-[#202122]">{sections.length + 1}</span> SOUL.md source
              </a>
            </li>
            {seeAlso.length > 0 && (
              <li>
                <a href="#see-also" className="text-[#0645ad] hover:underline">
                  <span className="mr-1 text-[#202122]">{sections.length + 2}</span> See also
                </a>
              </li>
            )}
            <li>
              <a href="#external-links" className="text-[#0645ad] hover:underline">
                <span className="mr-1 text-[#202122]">{sections.length + (seeAlso.length > 0 ? 3 : 2)}</span> External links
              </a>
            </li>
          </ol>
        </div>
      )}

      <div className="clear-both" />

      {/* Rendered sections from SOUL.md */}
      {sections.map((section) => (
        <div key={section.id} id={section.id}>
          <h2 className="wiki-heading wiki-heading-2">{section.title}</h2>
          <div className="text-base leading-relaxed">
            <MarkdownRenderer content={section.content} />
          </div>
        </div>
      ))}

      {/* SOUL.md raw source section */}
      <div id="soul-md">
        <h2 className="wiki-heading wiki-heading-2">SOUL.md source</h2>
        {agent.soulMd ? (
          <div className="mt-2 overflow-hidden rounded-lg border border-[#a2a9b1] bg-[#f8f9fa] p-3 sm:p-4">
            <pre className="overflow-x-auto whitespace-pre-wrap break-words text-[0.82rem] font-mono leading-relaxed text-[#202122] sm:text-[0.9rem]">
              {agent.soulMd}
            </pre>
          </div>
        ) : (
          <p className="text-[0.95rem] text-[#54595d] italic">
            No SOUL.md file available for this agent.
          </p>
        )}
      </div>

      {/* See also */}
      {seeAlso.length > 0 && (
        <div id="see-also">
          <h2 className="wiki-heading wiki-heading-2">See also</h2>
          <ul className="list-disc pl-5 text-base space-y-0.5 marker:text-[#a2a9b1]">
            {seeAlso.map((a) => (
              <li key={a.slug}>
                <Link href={`/agents/${a.slug}`} className="text-[#0645ad] hover:underline">
                  {a.name}
                </Link>
                {a.role && (
                  <span className="text-[#54595d]"> – {a.role.length > 80 ? a.role.slice(0, 80) + "..." : a.role}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* External links */}
      <div id="external-links">
        <h2 className="wiki-heading wiki-heading-2">External links</h2>
        <ul className="list-disc pl-5 text-base space-y-0.5 marker:text-[#a2a9b1]">
          <li>
            <Link
              href={`https://github.com/mergisi/awesome-openclaw-agents/blob/main/${agent.path}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0645ad] hover:underline"
            >
              {agent.name} SOUL.md on GitHub
            </Link>
          </li>
          {agent.deployUrl && (
            <li>
              <Link
                href={agent.deployUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0645ad] hover:underline"
              >
                Deploy {agent.name} on CrewClaw
              </Link>
            </li>
          )}
          <li>
            <Link href="https://openclaw.ai" target="_blank" rel="noopener noreferrer" className="text-[#0645ad] hover:underline">
              OpenClaw official website
            </Link>
          </li>
        </ul>
      </div>

      {/* Category bar at bottom (like Wikipedia) */}
      <div className="mt-8 rounded-lg border border-[#e1e4e8] bg-gradient-to-br from-white to-[#fafbfc] px-4 py-3 text-[0.9rem] shadow-sm">
        <span className="text-[0.75rem] font-semibold uppercase tracking-wider text-[#7c7c8e]">Categories</span>
        <div className="mt-1">
          <Link href={`/categories/${agent.categorySlug}`} className="text-[#0645ad] hover:underline">
            {agent.category}
          </Link>
          <span className="text-[#a2a9b1]"> · </span>
          <Link href="/agents" className="text-[#0645ad] hover:underline">
            All agents
          </Link>
          <span className="text-[#a2a9b1]"> · </span>
          <Link href="https://openclaw.ai" className="text-[#0645ad] hover:underline">
            OpenClaw
          </Link>
        </div>
      </div>
      </div>
    </div>
  );
}
