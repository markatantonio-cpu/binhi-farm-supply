import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";
import ProductImage from "@/components/ProductImage";
import QuantityControl from "@/components/QuantityControl";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cartStore";
import type { CartItem } from "@/types";
import { formatPeso } from "@/utils/formatPeso";

interface CartItemRowProps {
  item: CartItem;
}

export default function CartItemRow({ item }: CartItemRowProps) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const { product, quantity } = item;

  return (
    <li className="flex gap-3 py-4 sm:gap-4">
      <ProductImage
        category={product.category}
        name={product.name}
        className="size-16 shrink-0 sm:size-20"
        iconClassName="size-8 sm:size-9"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <Link to={`/products/${product.id}`} className="font-semibold hover:underline">
            {product.name}
          </Link>
          <p className="text-sm text-slate-500">
            {formatPeso(product.price)} per {product.unit}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 md:justify-end md:gap-4">
          <QuantityControl
            value={quantity}
            max={product.stock}
            onChange={(newQuantity) => updateQuantity(product.id, newQuantity)}
            label={`Quantity of ${product.name}`}
          />
          <div className="flex items-center gap-1">
            <span className="font-semibold md:w-24 md:text-right">{formatPeso(product.price * quantity)}</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => removeItem(product.id)}
              aria-label={`Remove ${product.name}`}
            >
              <Trash2 className="text-red-600" />
            </Button>
          </div>
        </div>
      </div>
    </li>
  );
}
