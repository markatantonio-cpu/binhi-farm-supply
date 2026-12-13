import { Badge } from "@/components/ui/badge";

interface StockBadgeProps {
  stock: number;
}

export default function StockBadge({ stock }: StockBadgeProps) {
  if (stock === 0) return <Badge variant="destructive">Sold out</Badge>;
  if (stock <= 10) return <Badge variant="warning">Only {stock} left</Badge>;
  return <Badge variant="success">In stock</Badge>;
}
