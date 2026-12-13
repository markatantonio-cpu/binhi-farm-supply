import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { selectItemCount, useCartStore } from "@/store/cartStore";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  // read straight from the store, no props passed down
  const itemCount = useCartStore(selectItemCount);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-6">
          <Link to="/" className="flex items-center gap-2 whitespace-nowrap font-bold text-green-800">
            <Sprout className="size-6 shrink-0" aria-hidden="true" />
            <span className="text-base sm:text-lg md:text-xl">Binhi Farm Supply</span>
          </Link>

          <nav className="flex items-center gap-1 md:gap-2">
            <Button asChild variant="ghost" className="hidden sm:inline-flex">
              <Link to="/">Shop</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/cart" aria-label={`Cart, ${itemCount} items`}>
                <ShoppingCart aria-hidden="true" />
                <span className="hidden sm:inline">Cart</span>
                <Badge>{itemCount}</Badge>
              </Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 md:px-6 md:py-10">{children}</main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
        Binhi Farm Supply · Seeds, tools and fertilizer for small farms
      </footer>
    </div>
  );
}
