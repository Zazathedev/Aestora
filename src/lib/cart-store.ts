import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartLine = {
  variantId: string;
  productHandle: string;
  qty: number;
};

type CartState = {
  lines: CartLine[];
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (variantId: string, productHandle: string, qty?: number) => void;
  setQty: (variantId: string, qty: number) => void;
  remove: (variantId: string) => void;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      open: false,
      setOpen: (open) => set({ open }),
      add: (variantId, productHandle, qty = 1) => {
        const lines = get().lines.map((line) => ({ ...line }));
        const found = lines.find((line) => line.variantId === variantId);
        if (found) found.qty += qty;
        else lines.push({ variantId, productHandle, qty });
        set({ lines, open: true });
      },
      setQty: (variantId, qty) => {
        if (qty < 1) {
          set({ lines: get().lines.filter((line) => line.variantId !== variantId) });
          return;
        }
        set({
          lines: get().lines.map((line) =>
            line.variantId === variantId ? { ...line, qty } : line,
          ),
        });
      },
      remove: (variantId) =>
        set({ lines: get().lines.filter((line) => line.variantId !== variantId) }),
    }),
    {
      name: "aestora-cart",
      skipHydration: true,
      partialize: (state) => ({ lines: state.lines }),
    },
  ),
);
