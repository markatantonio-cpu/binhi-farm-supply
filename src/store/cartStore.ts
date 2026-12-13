import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Product } from "@/types";

export interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

// keeps a quantity between 1 and what's in stock
function clamp(quantity: number, stock: number): number {
  return Math.max(1, Math.min(quantity, stock));
}

// persist saves the cart in the browser (localStorage), so it's still there after a refresh
export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      addItem: (product, quantity = 1) =>
        set((state) => {
          // can't add something that is sold out
          if (product.stock === 0) return state;

          const existing = state.items.find((item) => item.product.id === product.id);

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: clamp(item.quantity + quantity, product.stock) }
                  : item,
              ),
            };
          }

          return { items: [...state.items, { product, quantity: clamp(quantity, product.stock) }] };
        }),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        })),

      updateQuantity: (productId, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId
              ? { ...item, quantity: clamp(quantity, item.product.stock) }
              : item,
          ),
        })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "binhi-cart",
      // only save the items, not the functions
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

// small helpers for reading totals out of the store
export function selectItemCount(state: CartState): number {
  return state.items.reduce((sum, item) => sum + item.quantity, 0);
}

export function selectSubtotal(state: CartState): number {
  return state.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}
