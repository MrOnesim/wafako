# Paiement Fedapay — configuration

## Variables d’environnement (Vercel)

À définir dans **Project Settings → Environment Variables** :

| Variable | Valeur |
| --- | --- |
| `FEDAPAY_SECRET_KEY` | Clé secrète Fedapay (obligatoire). Ne jamais la committer. |
| `FEDAPAY_ENV` | `sandbox` (par défaut) ou `live` pour la production. |
| `NEXT_PUBLIC_SITE_URL` | Optionnel. URL publique du site, par exemple `https://wafako.bj`. Sert à construire l’URL de retour. |

Comportement :

- `sandbox` (ou variable absente) → `https://sandbox-api.fedapay.com/v1`.
- `live` → `https://api.fedapay.com/v1`.

Redéployer après modification des variables.

## URL de callback à enregistrer

Dans le tableau de bord Fedapay, enregistrer comme URL de retour / callback :

```text
https://<domain>/api/payment/fedapay/callback
```

Remplacer `<domain>` par le domaine réel du site. Fedapay redirige l’utilisateur vers cette URL avec les paramètres `id` et `status`. **Le `status` de l’URL n’est pas fiable** : le serveur récupère toujours la transaction auprès de l’API Fedapay avant de confirmer ou annuler la commande.

## Test en sandbox

1. Configurer `FEDAPAY_SECRET_KEY` avec une clé sandbox et laisser `FEDAPAY_ENV=sandbox`.
2. Enregistrer l’URL de callback sandbox dans le dashboard Fedapay.
3. Ajouter des articles au panier, saisir nom / email / téléphone, puis lancer le paiement.
4. Le site redirige vers la page de paiement hébergée Fedapay.
5. Choisir le moyen de paiement proposé par Fedapay (carte ou mobile money) et finaliser le test.
6. Après retour sur le site, vérifier les lignes correspondantes dans `order_requests` : `paymentRef` contient l’identifiant Fedapay, `paymentStatus` passe à `approved` et `status` à `confirmed` en cas de succès ; sinon les deux passent à `cancelled`.

La page de checkout Fedapay affiche elle-même le choix **carte bancaire / mobile money** : ce choix n’est pas fait sur le site WA FÀ-KÒ.

## Passage en production

Utiliser une clé secrète **live** et positionner `FEDAPAY_ENV=live`, puis enregistrer l’URL de callback avec le domaine de production.
