"use client";

import Link from "next/link";
import { AddToCart } from "@/components/add-to-cart";
import { OrderForm } from "@/components/order-form";
import type { Drink } from "@/data/catalog";
import type { GiftBox } from "@/data/catalog";

export function OrderSectionDrink({ drink }: { drink: Drink }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
      <div>
        <span className="eyebrow">Votre demande</span>
        <h2 className="display-title mt-5 text-[clamp(2.4rem,5vw,4rem)] text-cream text-balance">
          Une commande <span className="text-gold">simple et confirmée</span>
        </h2>
        <p className="lede mt-5">
          Indiquez la quantité, choisissez la livraison ou le retrait, puis transmettez votre demande structurée
          à WA FÀ-KÒ. L’équipe confirme le prix, la disponibilité et les modalités avant la commande.
        </p>
        <div className="panel mt-8 p-6">
          <h3 className="font-display text-xl text-cream">Ce que confirme l’équipe</h3>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-cream/65">
            <li>• Le prix et les formats définitifs</li>
            <li>• Les disponibilités de la boisson sélectionnée</li>
            <li>• Le montant de la livraison selon votre quartier</li>
            <li>• Le lieu et l’horaire en cas de retrait</li>
          </ul>
        </div>
      </div>
      <div>
        <OrderForm
          itemType="boisson"
          itemSlug={drink.slug}
          itemName={drink.name}
          priceLabel={drink.priceLabel}
          deliveryNote="Frais de livraison communiqués par WA FÀ-KÒ selon votre quartier à Cotonou, avant confirmation."
        />
        <div className="mt-6 rounded-2xl border border-gold/25 bg-gold/6 p-5">
          <div className="flex items-start gap-3 mb-3">
            <span className="mt-0.5 shrink-0 text-gold">🚚</span>
            <span className="text-sm text-cream/80">
              Ou ajoutez à votre panier pour composer une commande groupée.
            </span>
          </div>
          <AddToCart itemType="boisson" item={drink} />
        </div>
      </div>
    </div>
  );
}

export function OrderSectionBox({ giftBox }: { giftBox: GiftBox }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
      <div>
        <span className="eyebrow">Prise de commande</span>
        <h2 className="display-title mt-5 text-[clamp(2.4rem,5vw,4rem)] text-cream text-balance">
          Votre demande, <span className="text-gold">prête à envoyer</span>
        </h2>
        <p className="lede mt-5">
          Renseignez vos informations puis cliquez sur « Commander sur WhatsApp ». Une conversation préremplie
          s’ouvre avec tous les éléments nécessaires à WA FÀ-KÒ pour confirmer votre commande.
        </p>
        <div className="panel mt-8 p-6">
          <h3 className="font-display text-xl text-cream">Étapes de commande</h3>
          <ol className="mt-4 space-y-3 text-sm leading-6 text-cream/65">
            <li>1. Vous consultez la composition et le prix affiché.</li>
            <li>2. Vous choisissez livraison ou retrait.</li>
            <li>3. Vous renseignez vos coordonnées et précisions.</li>
            <li>4. Vous envoyez la demande structurée sur WhatsApp.</li>
            <li>5. WA FÀ-KÒ confirme disponibilité et modalités.</li>
          </ol>
        </div>
      </div>
      <div>
        <OrderForm
          itemType="coffret"
          itemSlug={giftBox.slug}
          itemName={giftBox.name}
          priceLabel={giftBox.priceLabel}
          deliveryNote={giftBox.deliveryNote}
        />
        <div className="mt-6 rounded-2xl border border-gold/25 bg-gold/6 p-5">
          <div className="flex items-start gap-3 mb-3">
            <span className="mt-0.5 shrink-0 text-gold">🎁</span>
            <span className="text-sm text-cream/80">
              Ajoutez ce coffret à votre panier pour le combiner avec d’autres articles.
            </span>
          </div>
          <AddToCart itemType="coffret" item={giftBox} />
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
      🛒 {label}
    </Link>
  );
}
