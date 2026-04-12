import Link from "next/link";
import { getCategoryColor } from "@/config/categories";

interface CategoryBadgeProps {
  category: string;
  categorySlug: string;
  small?: boolean;
  linked?: boolean;
}

export default function CategoryBadge({
  category,
  categorySlug,
  small = false,
  linked = true,
}: CategoryBadgeProps) {
  const colors = getCategoryColor(categorySlug);
  const className = `inline-flex items-center rounded-full border ${colors.bg} ${colors.text} ${colors.border} ${
    small ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-0.5 text-xs"
  } font-medium whitespace-nowrap`;

  if (linked) {
    return (
      <Link href={`/categories/${categorySlug}`} className={`${className} transition-opacity hover:opacity-80`}>
        {category}
      </Link>
    );
  }

  return <span className={className}>{category}</span>;
}
