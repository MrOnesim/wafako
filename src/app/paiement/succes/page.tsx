import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock3, MessageCircle, ShieldCheck } from "lucide-react";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { brand } from "@/data/catalog";
import { buildGeneralMessage } from "@/lib/whatsapp";
import { ClearCartOnSuccess } from "./clear-cart";

export const metadata: Metadata = {
  title: "Paiement confirmé — WA FÀ-KÒ",
  description: "Le suivi de votre commande WA FÀ-KÒ après règlement en ligne.",
  alternates: { canonical: "/paiement/succes" },
};

type PageProps = {
  searchParams: Promise<{ fedapay?: string; id?: string; session_id?: string }>;
};

export default async function PaiementSuccesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const fedapayStatus = params.fedapay?.toLowerCase() ?? "";
  const approved = fedapayStatus === "approved";
  const pending = fedapayStatus === "pending";
  const legacy = !fedapayStatus && Boolean(params.session_id);

  const title = approved
    ? "Paiement confirmé"
    : pending
      ? "Paiement en cours de confirmation"
      : legacy
        ? "Retour de paiement enregistré"
        : "Votre demande est enregistrée";
  const description = approved
    ? "Votre règlement Fedapay a été validé. WA FÀ-KÒ prépare votre commande et vous recontactera pour confirmer la livraison ou le retrait."
    : pending
      ? "Fedapay n’a pas encore finalisé la transaction. WA FÀ-KÒ vous contactera dès que le règlement sera confirmé."
      : "Votre paiement est en cours de vérification. Si vous avez une question, écrivez-nous sur WhatsApp en mentionnant votre référence.";

  return (
    <div className="min-h-[70vh] px-4">
      <ClearCartOnSuccess enabled={approved} />
      <section className="section-space">
        <div className="shell max-w-2xl text-center">
          <div className="mx-auto mb-7 grid h-20 w-20 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
            {approved ? <CheckCircle2 size={40} /> : <Clock3 size={40} />}
          </div>
          <span className="eyebrow eyebrow-center">Commande WA FÀ-KÒ</span>
          <h1 className="font-display mt-5 text-3xl font-semibold text-cream sm:text-4xl">{title}</h1>
          <p className="mt-5 text-cream/70">{description}</p>

          {(params.id || params.session_id) && (
            <div className="glass mt-8 rounded-2xl border border-cream/15 p-5 text-left">
              <p className="field-label">Référence de transaction</p>
              <p className="mono mt-2 break-all text-sm text-gold">
                {params.id ?? params.session_id}
              </p>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs text-cream/60">
            <span className="inline-flex items-center gap-2"><ShieldCheck size={16} className="text-gold" /> Paiement sécurisé Fedapay</span>
            <span className="inline-flex items-center gap-2"><MessageCircle size={16} className="text-gold" /> {brand.phoneDisplay}</span>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/" className="btn btn-gold inline-flex items-center justify-center gap-2">
              Retour à l’accueil <ArrowRight size={17} />
            </Link>
            <WhatsAppLink
              message={buildGeneralMessage("le suivi de ma commande après paiement")}
              label="Suivre ma commande sur WhatsApp"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
