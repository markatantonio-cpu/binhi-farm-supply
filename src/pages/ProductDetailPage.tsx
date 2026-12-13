import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, Star } from "lucide-react";
import { useProductQuery } from "@/api/productQueries";
import ProductImage from "@/components/ProductImage";
import QuantityControl from "@/components/QuantityControl";
import QueryState from "@/components/QueryState";
import StockBadge from "@/components/StockBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/store/cartStore";
import { formatPeso } from "@/utils/formatPeso";

export default function ProductDetailPage() {
  const { id = "" } = useParams();
  const { data: product, isLoading, isError, error, isSuccess } = useProductQuery(id);

  const addItem = useCartStore((state) => state.addItem);
  const inCart = useCartStore(
    (state) => state.items.find((item) => item.product.id === id)?.quantity ?? 0,
  );

  // how many to add; this only matters on this page, so it's local state
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(0);

  function handleAdd() {
    if (!product) return;
    addItem(product, quantity);
    setJustAdded(quantity);
    setQuantity(1);
  }

  return (
    <section className="space-y-6">
      <Button asChild variant="link" className="px-0">
        <Link to="/">
          <ArrowLeft aria-hidden="true" />
          Back to all products
        </Link>
      </Button>

      <QueryState
        isLoading={isLoading}
        isError={isError}
        error={error}
        isEmpty={isSuccess && !product}
        emptyMessage={`We couldn't find product "${id}".`}
      >
        {product && (
          <Card>
            <CardContent className="grid gap-6 p-4 md:grid-cols-2 md:gap-10 md:p-8">
              <ProductImage
                category={product.category}
                name={product.name}
                iconClassName="size-28 md:size-36"
              />

              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">{product.category}</Badge>
                  <StockBadge stock={product.stock} />
                </div>

                <div>
                  <h1 className="text-2xl font-bold md:text-3xl">{product.name}</h1>
                  <p className="mt-1 flex items-center gap-1 text-sm text-slate-600">
                    <Star className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                    {product.rating} rating
                  </p>
                </div>

                <p>
                  <span className="text-3xl font-bold text-green-800">{formatPeso(product.price)}</span>
                  <span className="ml-2 text-slate-500">per {product.unit}</span>
                </p>

                <p className="text-slate-700">{product.description}</p>

                <ul className="space-y-1 text-sm text-slate-700">
                  {product.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-center gap-2">
                      <Check className="size-4 text-green-700" aria-hidden="true" />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <Separator />

                {product.stock === 0 ? (
                  <p className="font-medium text-red-700">This item is sold out right now.</p>
                ) : inCart >= product.stock ? (
                  <p className="font-medium text-slate-700">
                    You already have all {product.stock} in your cart.
                  </p>
                ) : (
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <QuantityControl
                      value={quantity}
                      max={product.stock - inCart}
                      onChange={setQuantity}
                      label="Quantity to add"
                    />
                    <Button size="lg" onClick={handleAdd}>
                      Add to cart
                    </Button>
                  </div>
                )}

                {inCart > 0 && (
                  <div className="flex flex-wrap items-center gap-3 rounded-md bg-green-50 p-3 text-sm text-green-800">
                    <span>
                      {justAdded > 0 && `Added ${justAdded}. `}
                      {inCart} in your cart.
                    </span>
                    <Button asChild size="sm" variant="outline">
                      <Link to="/cart">View cart</Link>
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </QueryState>
    </section>
  );
}
