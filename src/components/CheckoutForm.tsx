import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { checkoutSchema } from "@/schemas";
import type { CheckoutDetails } from "@/types";

interface CheckoutFormProps {
  onPlaceOrder: (details: CheckoutDetails) => void;
}

export default function CheckoutForm({ onPlaceOrder }: CheckoutFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutDetails>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { fullName: "", phone: "", address: "" },
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Delivery details</CardTitle>
        <CardDescription>Cash on delivery. We'll text you before we deliver.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onPlaceOrder)} className="space-y-4" noValidate>
          <div className="space-y-2">
            <Label htmlFor="fullName">Full name</Label>
            <Input id="fullName" aria-invalid={Boolean(errors.fullName)} {...register("fullName")} />
            {errors.fullName && <p className="text-sm text-red-600">{errors.fullName.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Mobile number</Label>
            <Input
              id="phone"
              inputMode="numeric"
              placeholder="09XXXXXXXXX"
              aria-invalid={Boolean(errors.phone)}
              {...register("phone")}
            />
            {errors.phone && <p className="text-sm text-red-600">{errors.phone.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Delivery address</Label>
            <Input
              id="address"
              placeholder="Sitio / Barangay / Town / Province"
              aria-invalid={Boolean(errors.address)}
              {...register("address")}
            />
            {errors.address && <p className="text-sm text-red-600">{errors.address.message}</p>}
          </div>

          <Button type="submit" size="lg" className="w-full">
            Place order
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
