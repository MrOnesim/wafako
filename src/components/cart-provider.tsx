"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

type CartItem = {
  itemType: "boisson" | "coffret";
  itemSlug: string;
  itemName: string;
  priceLabel: string;
  image: string;
  imageAlt: string;
  quantity: number;
};

type CartContextType = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (itemType: string, itemSlug: string) => void;
  updateQuantity: (itemType: string, itemSlug: string, quantity: number) => void;
  clear: () => void;
  totalItems: number;
  isEmpty: boolean;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = "wafako_cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as CartItem[];
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // Ignore parse errors
    }
    setHydrated(true);
  }, []);

  // Save to localStorage whenever items change (after hydration)
  useEffect(() => {
    if (hydrated) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      } catch {
        // Ignore storage errors
      }
    }
  }, [items, hydrated]);

  const addItem = useCallback(
    (item: Omit<CartItem, "quantity">) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.itemType === item.itemType && i.itemSlug === item.itemSlug);
        if (existing) {
          return prev.map((i) =>
            i.itemType === item.itemType && i.itemSlug === item.itemSlug
              ? { ...i, quantity: i.quantity + 1 }
              : i,
          );
        }
        return [...prev, { ...item, quantity: 1 }];
      });
    },
    [],
  );

  const removeItem = useCallback((itemType: string, itemSlug: string) => {
    setItems((prev) => prev.filter((i) => !(i.itemType === itemType && i.itemSlug === itemSlug)));
  }, []);

  const updateQuantity = useCallback((itemType: string, itemSlug: string, quantity: number) => {
    if (quantity < 1) {
      removeItem(itemType, itemSlug);
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.itemType === itemType && i.itemSlug === itemSlug ? { ...i, quantity } : i,
      ),
    );
  }, [removeItem]);

  const clear = useCallback(() => {
    setItems([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const totalItems = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);
  const isEmpty = items.length === 0;

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clear, totalItems, isEmpty }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}
