"use client";

import { useCart } from "@/components/cart-provider";
import { useToast } from "@/components/toast-provider";
import { resolveItemPriceXof, type Drink, type GiftBox } from "@/data/catalog";

type AddToCartProps = {
  itemType: "boisson" | "coffret";
  item: Drink | GiftBox;
  formatId?: string;
  formatLabel?: string;
  priceXof?: number | null;
  className?: string;
  label?: string;
};

export function AddToCart({
  itemType,
  item,
  formatId,
  formatLabel,
  priceXof,
  className,
  label = "Ajouter au panier",
}: AddToCartProps) {
  const { addItem } = useCart();
  const { showToast } = useToast();

  const amount = priceXof === undefined ? resolveItemPriceXof(itemType, item.slug, formatId) : priceXof;
  const displayPrice = amount
    ? `${new Intl.NumberFormat("fr-FR").format(amount)} FCFA`
    : item.priceLabel;

  const handleAdd = () => {
    addItem({
      itemType,
      itemSlug: item.slug,
      format: formatId,
      itemName: formatLabel ? `${item.name} — ${formatLabel}` : item.name,
      priceLabel: displayPrice,
      priceXof: amount,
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
      {label}
      {amount ? ` · ${displayPrice}` : " · sur devis"}
    </button>
  );
}
