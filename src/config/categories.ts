export const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  business: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
  creative: { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-200" },
  data: { bg: "bg-green-50", text: "text-green-700", border: "border-green-200" },
  education: { bg: "bg-yellow-50", text: "text-yellow-700", border: "border-yellow-200" },
  engineering: { bg: "bg-orange-50", text: "text-orange-700", border: "border-orange-200" },
  finance: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200" },
  healthcare: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" },
  legal: { bg: "bg-slate-50", text: "text-slate-700", border: "border-slate-200" },
  marketing: { bg: "bg-pink-50", text: "text-pink-700", border: "border-pink-200" },
  operations: { bg: "bg-cyan-50", text: "text-cyan-700", border: "border-cyan-200" },
  productivity: { bg: "bg-indigo-50", text: "text-indigo-700", border: "border-indigo-200" },
  research: { bg: "bg-violet-50", text: "text-violet-700", border: "border-violet-200" },
  sales: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
  security: { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200" },
  support: { bg: "bg-teal-50", text: "text-teal-700", border: "border-teal-200" },
  writing: { bg: "bg-fuchsia-50", text: "text-fuchsia-700", border: "border-fuchsia-200" },
  coding: { bg: "bg-sky-50", text: "text-sky-700", border: "border-sky-200" },
  design: { bg: "bg-lime-50", text: "text-lime-700", border: "border-lime-200" },
  communication: { bg: "bg-orange-50", text: "text-orange-700", border: "border-orange-200" },
};

const defaultColor = { bg: "bg-gray-50", text: "text-gray-700", border: "border-gray-200" };

export function getCategoryColor(categorySlug: string) {
  // Try exact match first, then try matching the first word
  if (categoryColors[categorySlug]) return categoryColors[categorySlug];
  const firstWord = categorySlug.split("-")[0];
  return categoryColors[firstWord] || defaultColor;
}
