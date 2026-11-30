"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { AddToCart } from "@/components/add-to-cart";
import { OrderForm } from "@/components/order-form";
import { drinkFormatOptions, type Drink } from "@/data/catalog";

export function OrderSectionDrink({ drink }: { drink: Drink }) {
  const [format, setFormat] = useState<string>(drinkFormatOptions[0].id);
  const selected = drinkFormatOptions.find((option) => option.id === format) ?? drinkFormatOptions[0];
  const amount = new Intl.NumberFormat("fr-FR").format(selected.priceXof);

  return (
    <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
      <div>
        <span className="eyebrow">Commande directe</span>
        <h2 className="display-title mt-5 text-[clamp(2.4rem,5vw,4rem)] text-cream text-balance">
          Choisissez votre format, <span className="text-gold">on s’occupe du reste</span>
        </h2>
        <p className="lede mt-5">
          Sélectionnez un format, ajoutez au panier et réglez en ligne avec Fedapay, ou envoyez votre demande
          structurée à WA FÀ-KÒ. Le prix affiché est le prix appliqué.
        </p>

        <div className="panel mt-8 p-6">
          <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.22em] text-gold">
            Formats disponibles
          </p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Format de la boisson">
            {drinkFormatOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={format === option.id}
                onClick={() => setFormat(option.id)}
                className={`rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                  format === option.id
                    ? "border-gold bg-gold/12 text-cream"
                    : "border-cream/15 bg-cream/5 text-cream/70 hover:border-gold/50"
                }`}
              >
                <span className="block font-semibold">{option.label}</span>
                <span className="mt-1 block text-xs text-gold">
                  {new Intl.NumberFormat("fr-FR").format(option.priceXof)} FCFA
                </span>
              </button>
            ))}
          </div>
          <p className="mt-5 text-xs leading-6 text-cream/55">
            Livraison à Cotonou et environs calculée selon le quartier et confirmée avant expédition.
          </p>
        </div>
      </div>

      <div>
        <OrderForm
          itemType="boisson"
          itemSlug={drink.slug}
          itemName={drink.name}
          priceLabel={`${amount} FCFA · ${selected.label}`}
          deliveryNote="Frais de livraison communiqués par WA FÀ-KÒ selon votre quartier à Cotonou, avant confirmation."
        />
        <div className="mt-6 rounded-2xl border border-gold/25 bg-gold/6 p-5">
          <div className="mb-3 flex items-start gap-3">
            <ShoppingBag size={18} className="mt-0.5 shrink-0 text-gold" />
            <span className="text-sm text-cream/80">
              Ou composez une commande groupée avec paiement en ligne sécurisé.
            </span>
          </div>
          <AddToCart
            itemType="boisson"
            item={drink}
            formatId={selected.id}
            formatLabel={selected.label}
            priceXof={selected.priceXof}
            label="Ajouter au panier"
          />
        </div>
      </div>
    </div>
  );
}

export function CartButton({ label = "Voir mon panier", className }: { label?: string; className?: string }) {
  return (
    <Link
      href="/panier"
      className={`btn btn-outline flex items-center gap-2 text-sm ${className || ""}`}
      aria-label={label}
    >
      <ShoppingBag size={16} />
      {label}
    </Link>
  );
}
