import { useState } from "react";
import { Link } from "react-router-dom";
import { CircleCheck, ShoppingCart } from "lucide-react";
import CartItemRow from "@/components/CartItemRow";
import CheckoutForm from "@/components/CheckoutForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { selectItemCount, selectSubtotal, useCartStore } from "@/store/cartStore";
import type { CheckoutDetails, Order } from "@/types";
import { formatPeso } from "@/utils/formatPeso";

const SHIPPING_FEE = 150;
const FREE_SHIPPING_FROM = 3000;

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const itemCount = useCartStore(selectItemCount);
  const subtotal = useCartStore(selectSubtotal);

  // the order only matters on this page, so it's local state
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  function handlePlaceOrder(details: CheckoutDetails) {
    setPlacedOrder({
      id: `BIN-${Date.now().toString().slice(-6)}`,
      customer: details,
      items,
      total,
    });
    clearCart();
  }

  if (placedOrder) {
    return (
      <Card className="mx-auto max-w-lg text-center">
        <CardHeader className="items-center">
          <CircleCheck className="size-12 text-green-700" aria-hidden="true" />
          <CardTitle className="text-2xl">Salamat, {placedOrder.customer.fullName}!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-slate-600">
            Order <span className="font-semibold">{placedOrder.id}</span> for{" "}
            <span className="font-semibold">{formatPeso(placedOrder.total)}</span> is confirmed. We'll text{" "}
            {placedOrder.customer.phone} before delivery.
          </p>
          <Button asChild>
            <Link to="/">Continue shopping</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (items.length === 0) {
    return (
      <Card className="mx-auto max-w-lg text-center">
        <CardHeader className="items-center">
          <ShoppingCart className="size-12 text-slate-400" aria-hidden="true" />
          <CardTitle className="text-2xl">Your cart is empty</CardTitle>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link to="/">Browse products</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold md:text-3xl">Your cart</h1>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="min-w-0 lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle>
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={clearCart}>
              Clear cart
            </Button>
          </CardHeader>
          <CardContent>
            <ul className="divide-y divide-slate-200">
              {items.map((item) => (
                <CartItemRow key={item.product.id} item={item} />
              ))}
            </ul>
          </CardContent>
        </Card>

        <div className="min-w-0 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Order summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatPeso(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : formatPeso(shipping)}</span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-slate-500">
                  Free shipping on orders of {formatPeso(FREE_SHIPPING_FROM)} or more.
                </p>
              )}
              <Separator />
              <div className="flex justify-between text-base font-bold">
                <span>Total</span>
                <span>{formatPeso(total)}</span>
              </div>
            </CardContent>
          </Card>

          <CheckoutForm onPlaceOrder={handlePlaceOrder} />
        </div>
      </div>
    </section>
  );
}
