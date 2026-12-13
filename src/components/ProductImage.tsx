import { Droplets, FlaskConical, Shovel, Sprout, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProductCategory } from "@/types";

interface CategoryStyle {
  icon: LucideIcon;
  className: string;
}

// a coloured box with an icon for each category, so the store needs no image files
const CATEGORY_STYLES: Record<ProductCategory, CategoryStyle> = {
  [ProductCategory.Seeds]: { icon: Sprout, className: "bg-green-100 text-green-700" },
  [ProductCategory.Fertilizer]: { icon: FlaskConical, className: "bg-amber-100 text-amber-700" },
  [ProductCategory.Tools]: { icon: Shovel, className: "bg-stone-200 text-stone-700" },
  [ProductCategory.Irrigation]: { icon: Droplets, className: "bg-sky-100 text-sky-700" },
};

interface ProductImageProps {
  category: ProductCategory;
  name: string;
  className?: string;
  iconClassName?: string;
}

export default function ProductImage({ category, name, className, iconClassName }: ProductImageProps) {
  const { icon: Icon, className: colors } = CATEGORY_STYLES[category];

  return (
    <div
      role="img"
      aria-label={name}
      className={cn("flex aspect-square items-center justify-center rounded-md", colors, className)}
    >
      <Icon className={cn("size-16", iconClassName)} aria-hidden="true" />
    </div>
  );
}
