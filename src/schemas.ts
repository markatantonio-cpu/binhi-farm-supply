import { z } from "zod";
import { ProductCategory, type CheckoutDetails, type Product } from "@/types";

// checks product data coming from the "API" before the app uses it
export const productSchema: z.ZodType<Product> = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  category: z.nativeEnum(ProductCategory),
  price: z.number().positive(),
  unit: z.string().min(1),
  stock: z.number().int().min(0),
  rating: z.number().min(0).max(5),
  description: z.string(),
  highlights: z.array(z.string()),
});

export const productListSchema = z.array(productSchema);

// rules for the checkout form on the cart page
export const checkoutSchema: z.ZodType<CheckoutDetails> = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  phone: z
    .string()
    .trim()
    .regex(/^09\d{9}$/, "Use an 11-digit mobile number that starts with 09."),
  address: z.string().trim().min(10, "Please enter your full delivery address."),
});
