import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import ProductImage from "@/components/ProductImage";
import StockBadge from "@/components/StockBadge";
import { useCartStore } from "@/store/cartStore";
import type { Product } from "@/types";
import { formatPeso } from "@/utils/formatPeso";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const inCart = useCartStore(
    (state) => state.items.find((item) => item.product.id === product.id)?.quantity ?? 0,
  );

  const soldOut = product.stock === 0;
  const atLimit = inCart >= product.stock;

  return (
    <Card className="flex flex-col overflow-hidden">
      <Link to={`/products/${product.id}`} className="block p-4 pb-0">
        <ProductImage category={product.category} name={product.name} className="aspect-video" />
      </Link>

      <CardContent className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{product.category}</Badge>
          <StockBadge stock={product.stock} />
        </div>
        <Link to={`/products/${product.id}`} className="font-semibold hover:underline">
          {product.name}
        </Link>
        <p className="text-sm text-slate-500">{product.unit}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-lg font-bold text-green-800">{formatPeso(product.price)}</span>
          <span className="flex items-center gap-1 text-sm text-slate-600">
            <Star className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" />
            {product.rating}
          </span>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button className="w-full" onClick={() => addItem(product)} disabled={soldOut || atLimit}>
          {soldOut ? "Sold out" : inCart > 0 ? `Add another (${inCart} in cart)` : "Add to cart"}
        </Button>
      </CardFooter>
    </Card>
  );
}
