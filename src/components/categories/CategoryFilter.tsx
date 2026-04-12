"use client";

import { Category } from "@/lib/types";
import { getCategoryColor } from "@/config/categories";

interface CategoryFilterProps {
  categories: Category[];
  selected: string | null;
  onChange: (slug: string | null) => void;
}

export default function CategoryFilter({ categories, selected, onChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-1.5">
      <button
        onClick={() => onChange(null)}
        className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
          selected === null
            ? "border-gray-900 bg-gray-900 text-white"
            : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
        }`}
      >
        All
      </button>
      {categories.map((cat) => {
        const colors = getCategoryColor(cat.slug);
        const isSelected = selected === cat.slug;
        return (
          <button
            key={cat.slug}
            onClick={() => onChange(isSelected ? null : cat.slug)}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              isSelected
                ? `${colors.bg} ${colors.text} ${colors.border}`
                : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
            }`}
          >
            {cat.name}
            <span className="ml-1 text-[10px] opacity-60">{cat.count}</span>
          </button>
        );
      })}
    </div>
  );
}
