import { useState } from "react";
import { Search } from "lucide-react";
import { useProductsQuery } from "@/api/productQueries";
import ProductCard from "@/components/ProductCard";
import QueryState from "@/components/QueryState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductCategory } from "@/types";

// "All" plus every category from the enum
const FILTERS = ["All", ...Object.values(ProductCategory)] as const;
type CategoryFilter = (typeof FILTERS)[number];

export default function ProductListPage() {
  const { data: products = [], isLoading, isError, error } = useProductsQuery();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("All");

  const filtered = products.filter((product) => {
    const matchesCategory = category === "All" || product.category === category;
    const matchesSearch = product.name.toLowerCase().includes(search.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">Farm supplies</h1>
        <p className="mt-1 text-slate-600">Seeds, fertilizer, tools and irrigation for small farms.</p>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative md:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
            className="pl-9"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {FILTERS.map((filter) => (
            <Button
              key={filter}
              size="sm"
              variant={category === filter ? "default" : "outline"}
              onClick={() => setCategory(filter)}
              aria-pressed={category === filter}
            >
              {filter}
            </Button>
          ))}
        </div>
      </div>

      <QueryState
        isLoading={isLoading}
        isError={isError}
        error={error}
        isEmpty={filtered.length === 0}
        emptyMessage="No products match your search."
      >
        <p className="text-sm text-slate-500">
          Showing {filtered.length} of {products.length} products
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </QueryState>
    </section>
  );
}
