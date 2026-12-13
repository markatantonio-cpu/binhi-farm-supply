import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface QuantityControlProps {
  value: number;
  max: number;
  onChange: (quantity: number) => void;
  label: string;
}

// - [2] + buttons, used on the detail page and the cart page
export default function QuantityControl({ value, max, onChange, label }: QuantityControlProps) {
  return (
    <div className="inline-flex items-center gap-1" role="group" aria-label={label}>
      <Button
        variant="outline"
        size="icon"
        className="size-9"
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        aria-label="Decrease quantity"
      >
        <Minus />
      </Button>
      <span className="w-10 text-center font-semibold" aria-live="polite">
        {value}
      </span>
      <Button
        variant="outline"
        size="icon"
        className="size-9"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        <Plus />
      </Button>
    </div>
  );
}
