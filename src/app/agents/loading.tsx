export default function AgentsLoading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6">
        <div className="mb-2 h-8 w-32 animate-pulse rounded bg-gray-100" />
        <div className="h-4 w-64 animate-pulse rounded bg-gray-50" />
      </div>
      <div className="mb-4 h-9 w-48 animate-pulse rounded-md bg-gray-100" />
      <div className="mb-5 flex flex-wrap gap-1.5">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-7 w-20 animate-pulse rounded-full bg-gray-100" />
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="rounded-lg border border-gray-200 p-4">
            <div className="mb-2 flex justify-between">
              <div className="h-5 w-32 animate-pulse rounded bg-gray-100" />
              <div className="h-5 w-16 animate-pulse rounded-full bg-gray-50" />
            </div>
            <div className="h-4 w-full animate-pulse rounded bg-gray-50" />
          </div>
        ))}
      </div>
    </div>
  );
}
