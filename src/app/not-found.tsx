import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1200px] flex-1 px-4 py-6">
      <h1
        className="mb-1 border-b border-[#a2a9b1] pb-1 text-[2rem] font-normal text-[#202122]"
        style={{ fontFamily: "'Linux Libertine', Georgia, Times, serif" }}
      >
        Page not found
      </h1>
      <p className="my-3 text-base text-[#202122]">
        WikiClaw does not have an article with this exact name. You may want to:
      </p>
      <ul className="list-disc pl-5 text-base space-y-1 marker:text-[#a2a9b1]">
        <li>
          <Link href="/search" className="text-[#0645ad] hover:underline">
            Search for it
          </Link>{" "}
          using the search box above.
        </li>
        <li>
          <Link href="/agents" className="text-[#0645ad] hover:underline">
            Browse all agents
          </Link>{" "}
          to find what you&apos;re looking for.
        </li>
        <li>
          Return to the{" "}
          <Link href="/" className="text-[#0645ad] hover:underline">
            main page
          </Link>
          .
        </li>
      </ul>
    </div>
  );
}
