"use client";

import { useEffect } from "react";
import { useCart } from "@/components/cart-provider";

export function ClearCartOnSuccess({ enabled }: { enabled: boolean }) {
  const { clear } = useCart();

  useEffect(() => {
    if (enabled) clear();
  }, [clear, enabled]);

  return null;
}
