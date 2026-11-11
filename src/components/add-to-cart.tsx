"use client";

import { useCart } from "@/components/cart-provider";
import { useToast } from "@/components/toast-provider";
import type { Drink } from "@/data/catalog";
import type { GiftBox } from "@/data/catalog";

type AddToCartProps = {
  itemType: "boisson" | "coffret";
  item: Drink | GiftBox;
  className?: string;
};

export function AddToCart({ itemType, item, className }: AddToCartProps) {
  const { addItem } = useCart();
  const { showToast } = useToast();

  const handleAdd = () => {
    addItem({
      itemType,
      itemSlug: item.slug,
      itemName: item.name,
      priceLabel: item.priceLabel,
      image: item.image,
      imageAlt: item.imageAlt,
    });
    showToast(`${item.name} ajouté au panier`, "success");
  };

  return (
    <button
      type="button"
      onClick={handleAdd}
      className={`btn btn-gold w-full text-sm ${className || ""}`}
    >
      Ajouter au panier
    </button>
  );
}

