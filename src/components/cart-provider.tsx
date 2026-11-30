"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type CartItem = {
  itemType: "boisson" | "coffret";
  itemSlug: string;
  /** Format choisi pour une boisson (ex. "3l"). */
  format?: string;
  itemName: string;
  priceLabel: string;
  /** Montant unitaire exact en FCFA ; absent pour les articles sur devis. */
  priceXof?: number | null;
  image: string;
  imageAlt: string;
  quantity: number;
};

type CartContextType = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (itemType: string, itemSlug: string, format?: string) => void;
  updateQuantity: (itemType: string, itemSlug: string, quantity: number, format?: string) => void;
  clear: () => void;
  totalItems: number;
  isEmpty: boolean;
  subtotalXof: number;
  hasQuoteItems: boolean;
  payableItems: CartItem[];
  quoteItems: CartItem[];
};

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = "wafako_cart";

const sameLine = (a: CartItem, b: Pick<CartItem, "itemType" | "itemSlug" | "format">) =>
  a.itemType === b.itemType && a.itemSlug === b.itemSlug && (a.format ?? "") === (b.format ?? "");

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored) as CartItem[];
          if (Array.isArray(parsed)) {
            setItems(parsed.map((item) => ({ ...item, priceXof: item.priceXof ?? null })));
          }
        }
      } catch {
        // Ignore parse errors
      }
      if (!cancelled) setHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (hydrated) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      } catch {
        // Ignore storage errors
      }
    }
  }, [items, hydrated]);

  const addItem = useCallback((item: Omit<CartItem, "quantity">) => {
    setItems((prev) => {
      const existing = prev.find((line) => sameLine(line, item));
      if (existing) {
        return prev.map((line) => (sameLine(line, item) ? { ...line, quantity: line.quantity + 1 } : line));
      }
      return [...prev, { ...item, priceXof: item.priceXof ?? null, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((itemType: string, itemSlug: string, format?: string) => {
    setItems((prev) => prev.filter((line) => !sameLine(line, { itemType: itemType as CartItem["itemType"], itemSlug, format })));
  }, []);

  const updateQuantity = useCallback(
    (itemType: string, itemSlug: string, quantity: number, format?: string) => {
      if (quantity < 1) {
        removeItem(itemType, itemSlug, format);
        return;
      }
      setItems((prev) =>
        prev.map((line) =>
          sameLine(line, { itemType: itemType as CartItem["itemType"], itemSlug, format })
            ? { ...line, quantity }
            : line,
        ),
      );
    },
    [removeItem],
  );

  const clear = useCallback(() => {
    setItems([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const totalItems = useMemo(() => items.reduce((sum, line) => sum + line.quantity, 0), [items]);
  const payableItems = useMemo(() => items.filter((line) => typeof line.priceXof === "number"), [items]);
  const quoteItems = useMemo(() => items.filter((line) => typeof line.priceXof !== "number"), [items]);
  const subtotalXof = useMemo(
    () => payableItems.reduce((sum, line) => sum + (line.priceXof ?? 0) * line.quantity, 0),
    [payableItems],
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clear,
        totalItems,
        isEmpty: items.length === 0,
        subtotalXof,
        hasQuoteItems: quoteItems.length > 0,
        payableItems,
        quoteItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}
