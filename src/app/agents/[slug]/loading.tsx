export default function AgentDetailLoading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex items-center gap-1.5">
        <div className="h-4 w-12 animate-pulse rounded bg-gray-100" />
        <span className="text-gray-300">/</span>
        <div className="h-4 w-16 animate-pulse rounded bg-gray-100" />
        <span className="text-gray-300">/</span>
        <div className="h-4 w-24 animate-pulse rounded bg-gray-100" />
      </div>
      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="min-w-0 flex-1">
          <div className="mb-2 h-8 w-64 animate-pulse rounded bg-gray-100" />
          <div className="mb-8 h-4 w-96 animate-pulse rounded bg-gray-50" />
          <div className="h-4 w-16 animate-pulse rounded bg-gray-100 mb-3" />
          <div className="rounded-lg border border-gray-200 p-6 space-y-3">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-4 animate-pulse rounded bg-gray-50" style={{ width: `${70 + Math.random() * 30}%` }} />
            ))}
          </div>
        </div>
        <div className="w-full shrink-0 lg:w-72">
          <div className="rounded-lg border border-gray-200 bg-gray-50 p-5 space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i}>
                <div className="mb-1 h-3 w-16 animate-pulse rounded bg-gray-200" />
                <div className="h-4 w-32 animate-pulse rounded bg-gray-100" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
