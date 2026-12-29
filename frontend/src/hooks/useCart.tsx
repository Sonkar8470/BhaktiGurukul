import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useProducts } from "@/hooks/useProducts";
import { cartTotal, type Product } from "@/lib/products";

const STORAGE_KEY = "bhakti-gurukul-cart";
export const MAX_QUANTITY = 20;

interface CartLine {
  product: Product;
  quantity: number;
}

interface CartContextType {
  lines: CartLine[];
  count: number;
  total: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  add: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextType | null>(null);

const clamp = (quantity: number) => Math.min(MAX_QUANTITY, Math.max(0, Math.floor(quantity)));

const readStored = (): Record<string, number> => {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    if (typeof stored !== "object" || stored === null) return {};
    return Object.fromEntries(
      Object.entries(stored)
        .filter(([, quantity]) => Number.isFinite(quantity))
        .map(([id, quantity]) => [id, clamp(quantity as number)]),
    );
  } catch {
    return {};
  }
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [quantities, setQuantities] = useState(readStored);
  const [isOpen, setIsOpen] = useState(false);
  const { products } = useProducts(Object.values(quantities).some((quantity) => quantity > 0));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities));
    } catch {
      // Storage can be full or blocked. The cart still works until the page is closed.
    }
  }, [quantities]);

  const value = useMemo(() => {
    // Products removed from the shop drop out of saved carts here.
    const lines = products
      .filter((product) => !product.isSample && quantities[product.id] > 0)
      .map((product) => ({ product, quantity: quantities[product.id] }));
    const setQuantity = (id: string, quantity: number) => setQuantities((q) => ({ ...q, [id]: clamp(quantity) }));

    return {
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      total: cartTotal(lines),
      isOpen,
      setIsOpen,
      add: (id: string) => {
        setQuantities((q) => ({ ...q, [id]: clamp((q[id] ?? 0) + 1) }));
        setIsOpen(true);
      },
      setQuantity,
      clear: () => setQuantities({}),
    };
  }, [products, quantities, isOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart must be used inside CartProvider");
  return cart;
};
