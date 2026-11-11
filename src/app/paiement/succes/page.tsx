export default function PaiementSuccesPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <section className="section-space">
        <div className="shell max-w-md">
          <div className="text-gold text-6xl mb-6">✅</div>
          <h1 className="font-display text-3xl font-semibold text-cream">Paiement confirmé</h1>
          <p className="mt-4 text-cream/65">
            Votre paiement a bien été enregistré. WA FÀ-KÒ va maintenant préparer votre commande et vous recontacter sur WhatsApp pour confirmer les modalités de livraison ou de retrait.
          </p>
          <div className="mt-10">
            <a href="/" className="btn btn-gold">
              Retour à l’accueil
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
