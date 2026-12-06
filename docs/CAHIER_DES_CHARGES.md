# Cahier des charges — Site vitrine WA FÀ-KÒ

| Champ | Valeur |
|---|---|
| Projet | Site vitrine et catalogue en ligne de WA FÀ-KÒ |
| Commanditaire | WA FÀ-KÒ, entreprise béninoise de boissons traditionnelles (Cotonou, Bénin) |
| Objet | Définir les objectifs, contenus, fonctionnalités, contraintes et critères de recette du site |
| Version | 3.5 — 3 décembre 2026 |
| Statut | Document de référence (site déjà déployé en production) |
| Dernière révision | Descriptions officielles des trois boissons transmises par le commanditaire : vin de palme (Atan Tchéké), boisson sucrée au maïs (Tchakpalo Vîvî) et bière de mil (Tchoukoutou Boss), avec composition réelle et profils de dégustation alignés |
| Lieu de diffusion | https://wa-fa-ko-website.vercel.app |

---

## 1. Préambule

WA FÀ-KÒ (« La référence en boissons traditionnelles ») valorise le patrimoine culinaire béninois à travers la production et la commercialisation de boissons traditionnelles (Atan Tchéké, Tchakpalo Vîvî, Tchoukoutou BOSS), la composition de coffrets cadeaux sous la collection **XWÉ FÀ**, des prestations de buffets traditionnels et la location d'accessoires (calebasses, terre cuite, éléments de présentation).

L'entreprise est implantée à **Cotonou, Bénin**. Ses canaux de contact sont le téléphone (`+229 01 44 68 97 23`), l'e-mail (`wafako2025@gmail.com`), WhatsApp Business et ses profils Instagram, Facebook et TikTok.

Le présent cahier des charges a pour but de servir de **référentiel complet** : il consigne l'identité, les contenus réels (textes, tarifs, formules), les choix de design, les exigences techniques et les critères de validation du site vitrine.

> **Point à valider par le commanditaire** : les textes fournis par l'entreprise écrivent parfois le nom « WA FÀ-KÔ » (avec Ô), alors que le site utilise « WA FÀ-KÒ » (avec Ò). Une seule orthographe doit être retenue et appliquée partout (site, réseaux sociaux, Google Business Profile, documents commerciaux).

---

## 2. Contexte et objectifs

### 2.1 Contexte

- L'entreprise disposait initialement d'une présence en ligne très limitée et d'aucune présence organique notable sur Google (recherche « WA FÀ-KÒ » : aucun résultat propre au site).
- Les ventes et demandes de devis se font principalement par **WhatsApp** et par téléphone.
- L'entreprise possède un catalogue, des tarifs détaillés, des formules événementielles structurées et une identité culturelle forte : le site doit la retranscrire sans donner un aspect « générique » ou « IA ».

### 2.2 Objectifs

| Objectif | Indicateur de réussite |
|---|---|
| Être trouvé sur Google sur le nom de marque et les requêtes métier | Présence dans les résultats pour « wafako », « boissons traditionnelles Cotonou », « coffret cadeau Bénin », etc. ; score SEO Lighthouse 100 |
| Présenter l'offre de manière claire et premium | 16 pages publiées, catalogue et tarifs consultables sans demande préalable |
| Générer des prises de contact qualifiées | Boutons WhatsApp sur chaque page, messages pré-remplis selon le produit/formule, formulaire de contact |
| Servir de support commercial pour les prestations | 3 formules buffet détaillées (contenu, tarif, conditions) avec réservation WhatsApp directe |
| Refléter l'identité culturelle de la marque | Accueil noir/or premium et animé (parallaxe, révélations mot à mot, catalogue épinglé piloté au scroll, récit collant) ; coffrets réunis sur XWÉ FÀ seul ; inserts « Le Dossier » limités aux pages Tarifs et Prestations |
| Être accessible et rapide sur mobile | Responsive 320 px → 1920 px, accessibilité Lighthouse ≥ 95, vidéos compressées à prévoir |

### 2.3 Cibles

1. **Particuliers Cotonou / Bénin** — achat de boissons, coffrets cadeaux, événements familiaux (baptêmes, communions, anniversaires).
2. **Professionnels** — bars, restaurants, revendeurs (tarifs grossistes), agences événementielles, entreprises (réceptions, cadeaux d'affaires).
3. **Diaspora et visiteurs** — découverte du patrimoine béninois, coffrets à offrir, souvenirs culturels.
4. **Curieux / presse / partenaires** — information sur l'entreprise, son histoire, sa mission, ses réseaux sociaux.

---

## 3. Périmètre du projet

### 3.1 Périmètre principal — site vitrine

- Site public responsive, en **français**, sans espace client obligatoire pour consulter les contenus.
- Présentation de l'entreprise, des 3 boissons, des 4 coffrets XWÉ FÀ (seul espace coffrets du site), des 3 formules buffet, de la location d'accessoires, de la galerie et des témoignages.
- Commande directe : ajout au panier depuis les fiches boissons et XWÉ FÀ, sous-total exact pour les boissons, tunnel de commande unifié, paiement en ligne via Fedapay (carte bancaire et mobile money) ou confirmation WhatsApp.
- Tarifs affichés publiquement (détail, grossistes, formules buffet).
- Prise de contact : WhatsApp ( lien direct avec message pré-rempli ), téléphone, e-mail, formulaire.
- Référencement naturel : métadonnées, données structurées, sitemap, robots.txt, Search Console.
- Hébergement, sécurité, maintenance corrective.

### 3.2 Modules annexes déjà livrés (hors cœur vitrine)

Panier persistant (localStorage) avec sous-total et gestion des articles sur devis, comptes clients et administrateurs (NextAuth), tableau de bord admin, export CSV des commandes, génération de factures PDF, rappels automatiques par cron, intégrations Fedapay / SMTP / Twilio / WhatsApp Business (clés en attente). Le Stripe initial reste en place mais n'est plus proposé au public. Ces modules ne doivent pas nuire à la simplicité perçue du site vitrine (notamment : **aucun bouton panier dans la barre de navigation**).

### 3.3 Hors périmètre / à réserver

- Paiement en ligne réellement actif (nécessite la clé secrète Fedapay définitive et le compte marchand validé ; mode sandbox par défaut tant que `FEDAPAY_ENV` n'est pas `live`).
- CRM, facturation récurrente, espace revendeur dédié.
- Application mobile, multilingue, moteur de recherche interne avancé.
- Achat d'images ou de photos Google Maps (interdit par les conditions d'utilisation) : les visuels doivent être fournis par l'entreprise.

---

## 4. Arborescence du site (16 URLs indexables)

```
/                            Accueil — refonte noir/or, animations fortes et commande directe
/boissons                    Catalogue + tarifs détail et grossistes
/boissons/atan-tcheke        Fiche Atan tchéké
/boissons/tchakpalo-vivi     Fiche Tchakpalo vivi
/boissons/tchoukoutou-boss   Fiche Tchoukoutou boss
/xwe-fa                      Collection XWÉ FÀ (seul espace coffrets : manifeste + 4 coffrets)
/xwe-fa/coffret-solo
/xwe-fa/coffret-couple       (nouveauté)
/xwe-fa/coffret-groupe
/xwe-fa/coffret-groupe-prestige
/prestations                 Prestations + 3 formules buffet
/location                    Location d'accessoires
/galerie                     Galerie filtrable
/a-propos                    Histoire, mission, plan Google Maps, contact
/mentions-legales
/confidentialite
```

Pages fonctionnelles complémentaires (non indexées prioritaires) : `/commande`, `/panier`, `/connexion`, `/inscription`, `/compte`, `/paiement/succes`, routes API (auth, commandes, cron, newsletter).

Anciennes URLs `/coffrets`, `/coffrets/coffret-decouverte`, `/coffrets/coffret-heritage` et `/coffrets/coffret-celebration` : **redirection permanente (308)** vers `/xwe-fa` et les coffrets XWÉ FÀ équivalents. Aucun contenu dupliqué n'est conservé.

---

## 5. Contenus éditoriaux

### 5.1 Identité de marque

| Élément | Contenu |
|---|---|
| Nom | WA FÀ-KÒ (à confirmer, voir préambule) |
| Signature | « La référence en boissons traditionnelles. » |
| Tagline | « L'authenticité de nos traditions, le plaisir de les partager. » |
| Baseline | « La tradition dans chaque dégustation. » |
| Ville | Cotonou, Bénin |
| Téléphone | +229 01 44 68 97 23 |
| E-mail | wafako2025@gmail.com |
| WhatsApp | +229 01 44 68 97 23 |
| Réseaux sociaux | Instagram `@wafako5` · Facebook `profile.php?id=61585776540354` · TikTok `@wafako1` |
| Plan | Lien Google Maps de l'établissement (intégré sur `/a-propos`) |
| Adresse postale | **À compléter** (quartier, rue, repère) par le commanditaire |

### 5.2 Boissons et tarifs

Trois boissons, avec photographie dédiée, fiche détaillée, profil gustatif, conseils de service et informations à confirmer avant commande (ingrédients, caractère alcoolisé, conservation).

| Produit | Visuel | Profil |
|---|---|---|
| Atan Tchéké | `/images/Atan.jpeg` | Douceur, céréalier |
| Tchakpalo Vîvî | `/images/Tchakpalo.jpeg` | Fraîcheur, vif |
| Tchoukoutou BOSS | `/images/Tchoukoutou.jpeg` | Caractère, profond |

**Tarifs détail (identiques pour les trois boissons)** :

| Format | Prix |
|---|---|
| 1 litre | 2 000 F |
| 3 litres | 5 000 F |
| 5 litres avec bidon recyclé | 7 500 F |
| 5 litres avec bidon neuf | 8 500 F |

**Tarifs grossistes** :

| Volume | Prix | Précision |
|---|---|---|
| À partir de 15 litres | 1 000 F le litre | Sans bidon |
| 25 litres de boisson | 18 000 F | Sans bidon |
| À partir de 3 bidons de 25 litres | 15 000 F par bidon | Sans les bidons vides |

> Une quatrième boisson, **Adoyo Kabo**, apparaît dans les formules buffet sans figurer au catalogue public. À publier ou non selon la décision du commanditaire.

### 5.3 Anciens coffrets classiques — collection retirée

Les trois anciens coffrets (« Découverte », « Héritage », « Célébration ») ne constituent plus un espace distinct : leurs visuels sont réutilisés dans XWÉ FÀ et les URL historiques redirigent vers `/xwe-fa`. Toute la communication commerciale sur les coffrets passe désormais par la collection XWÉ FÀ, afin d'éviter la duplication de contenu.

### 5.4 Collection XWÉ FÀ — « Bien plus qu'un coffret, une expérience à vivre »

Manifeste à intégrer : *« Et si nous faisions de nos traditions une expérience inoubliable ? Il y a des moments qui méritent mieux que l'ordinaire… »* — le texte complet est repris sur la page `/xwe-fa`.

| Coffret | Sous-titre | Public / occasion |
|---|---|---|
| Coffret Solo | Votre instant à vous | Dîner en solo, soirée tranquille, plaisir personnel |
| **Coffret Couple** | Votre moment à deux | Dîner romantique, escapade, surprise, Saint-Valentin |
| Coffret Groupe | Le plaisir de partager | Retrouvailles entre amis, sorties, activités, plage |
| Coffret Groupe Prestige | Recevoir avec distinction | Réception privée, dîner chic, invités de marque (jusqu'à 10 personnes) |

Chaque coffret dispose d'une fiche détaillée : description, histoire, composition (quantités indicatives), occasions, modalités de livraison/retrait et bouton de demande WhatsApp.

### 5.5 Formules buffet événementiel

Trois formules présentées en fiches complètes sur `/prestations`, chacune avec : tarif par personne, minimum de convives, exemples de budget, liste des amuse-bouches, boissons incluses, apéritif le cas échéant, éléments d'expérience, citation de clôture et bouton « Réserver cette formule » (WhatsApp pré-rempli).

#### Formule 1 — À la Table des Anciens *(Signature)*
- **Positionnement** : « Une immersion au cœur de nos traditions. » Buffet expérientiel : saveurs, boissons, présentation et service traditionnels.
- **Tarif** : 7 000 FCFA / personne — à partir de **40 personnes** (40 pers. = 280 000 FCFA ; 80 pers. = 560 000 FCFA).
- **9 amuse-bouches inclus** : maïs bouilli + arachides ; dattes ; ablo yôki cuit ; agbéli ; klaklou à base d'agbéli ; klakou à l'huile rouge ; klakou à l'huile d'arachide ; andou ; ahayoé.
- **4 boissons incluses** : Atan Tchéké, Tchakpalo Vîvî, Tchoukoutou BOSS, Adoyo Kabo.
- **Apéritif** : Amandogodi, apéritif alcoolisé traditionnel en bouteille.
- **Expérience** : décor traditionnel authentique, accès libre au buffet, serveurs circulant parmi les invités, réassort et suivi, équipe dédiée, transport et rangement inclus.
- **Chute** : « Quand nos traditions ne sont pas seulement servies… mais véritablement vécues. »

#### Formule 2 — Au Cœur de la Case
- **Positionnement** : « L'alliance de la tradition et de la modernité. » Univers tradi-moderne élégant et chaleureux.
- **Tarif** : 4 000 FCFA / personne — à partir de **50 personnes** (50 pers. = 200 000 FCFA).
- **6 amuse-bouches au choix** parmi : ahayoé, chips de banane, chips de patate douce, chips de taro, œuf, pastel à la viande, pastel au poisson, atchoumon, petits pains.
- **4 boissons incluses** : Atan Tchéké, Tchakpalo Vîvî, Tchoukoutou BOSS, Adoyo Kabo.
- **Expérience** : buffet à volonté, installation complète, décor tradi-moderne, personnalisation de l'espace (nom, initiales, couleurs, visuels), présentation en calebasses/jarres/gobelets en terre cuite, réassort, 3 à 4 serveurs selon l'affluence, transport, rangement, débarrassage, 8 heures de prestation.
- **Chute** : « Quand la richesse de nos traditions rencontre l'élégance de la modernité. »

#### Formule 3 — À la Case
- **Positionnement** : « L'essentiel de la tradition, dans une expérience conviviale. »
- **Tarif** : 3 000 FCFA / personne — à partir de **50 personnes** (50 pers. = 150 000 FCFA).
- **5 amuse-bouches au choix parmi 12** : andou, coco râpé, tofi, konkada, nougat, atchomon, klui-klui pimenté, klui-klui nature, klèklè, rond salé, ablo yôki séché, petit pain.
- **3 boissons incluses** : Atan Tchéké, Tchakpalo Vîvî, Tchoukoutou BOSS.
- **Expérience** : installation, réassort, 2 serveurs, organisation du buffet, petites calebasses, service dans de vraies feuilles, 8 heures de prestation, transport de l'équipe, rangement et débarrassage.
- **Chute** : « Réservez votre date et composez votre sélection. »

**NB — À savoir (à afficher sous les formules)** :
1. Formules proposées à partir de 40 personnes (Table des Anciens) ou 50 personnes (Au Cœur de la Case, À la Case).
2. Buffets entièrement ajustables selon les besoins, les envies, le nombre d'invités et le type d'événement.
3. Toute modification de composition ou de niveau de prestation peut entraîner une révision du tarif.
4. Tarifs établis pour la zone habituelle ; déplacement hors zone → frais supplémentaires et tarif ajusté.
5. Une proposition personnalisée peut être établie selon les besoins.

### 5.6 Location d'accessoires

Trois catégories, avec visuel, description et tarif sur devis : calebasses traditionnelles, verres en terre cuite, ensemble de présentation (plateaux, raffia, nappages). Conditions à confirmer : disponibilité, quantités, durée, lieu, caution, transport, restitution.

### 5.7 Autres contenus

- **À propos** : mission de valorisation du patrimoine, ancrage à Cotonou, carte Google Maps, coordonnées, réseaux sociaux officiels (SVG officiels, aucun emoji).
- **Galerie** : 18 visuels classés Boissons / Coffrets / Événements / Accessoires, filtrables.
- **Témoignages** : bloc sombre sur l'accueil.
- **Vidéos** : `vidéo-de-présentation-wafako.mp4` (accueil) et `Vidéo-de-présentation-des-location.mp4` (page location). Lecture **uniquement au clic** (boutons Lecture/Pause), jamais d'autoplay, cadrage `object-contain` pour ne jamais couper les têtes.
- **Mentions légales / Confidentialité** : pages présentes à faire relire juridiquement.

---

## 6. Fonctionnalités attendues

### 6.1 Vitrine (essentiel)

| Fonctionnalité | Détail |
|---|---|
| Navigation claire | Menu principal + sous-menu « Services » (Prestations, Location), fil d'Ariane, état de page actif (`aria-current`) |
| Fiches produits | Galerie, composition, profil, tarifs, bouton WhatsApp contextuel |
| Tarifs | Tableaux détail et grossiste lisibles, sans formulaire préalable |
| Réservation de formule | Bouton WhatsApp avec message pré-rempli incluant nom de la formule et tarif |
| Galerie | Filtres par catégorie, lightbox/animation douce |
| Vidéos | Contrôle manuel, poster, pas d'autoplay, respect de `prefers-reduced-motion` |
| Contact | WhatsApp flottant, téléphone cliquable, e-mail, formulaire avec validation |
| Réseaux sociaux | Icônes SVG officielles (Instagram, Facebook, TikTok, WhatsApp) avec `target="_blank"` et `rel="noopener noreferrer"` |
| Recherche Google | Métadonnées uniques par page, données structurées, sitemap soumis dans GSC |
| Accessibilité | Contrastes conformes, navigation clavier, textes alternatifs, sémantique HTML, Lighthouse ≥ 95 |

### 6.2 Modules d'accompagnement

Panier localStorage (sans bouton dans la navbar), commande guidée, comptes client/admin (NextAuth v5 + bcrypt), tableau de bord admin, export CSV, factures PDF, rappels de commandes par cron, limitation de débit (60 req/min/IP), redirections admin protégées par middleware.

---

## 7. Direction artistique

### 7.1 Principe général — accueil noir/or (version retenue)

L'accueil conserve l'identité premium historique de WA FÀ-KÒ : fond encre, accents or et crème, typographie Fraunces, motifs géométriques discrets. C'est le choix **validé par le commanditaire** après l'essai d'une refonte « papier crème » qui n'a pas été retenue (voir 7.4).

#### Palette principale (tokens `@theme` de `globals.css`)

| Rôle | Couleur | Token | Usage |
|---|---|---|---|
| Encre (fond global) | `#0E0A07` | `--color-ink` | `body`, hero, fonds principaux, boutons |
| Nuit | `#1A120C` | `--color-night` | Sections alternées, bandeaux |
| Cacao | `#3A2416` | `--color-cocoa` | Dégradés, bordures, textes secondaires clairs |
| Or | `#DFA04B` | `--color-gold` | Accents, titres italiques, bordures, focus, CTA |
| Or clair | `#F4C883` | `--color-goldlight` | Dégradés, survols, halos |
| Ocre | `#C77B27` | `--color-ochre` | Ombre des cartes, reflets |
| Crème | `#F3DCB8` | `--color-cream` | Texte sur fond sombre |
| Lin | `#F8F1E5` | `--color-linen` | Sections claires |
| Lin foncé | `#EFE3D0` | `--color-linen-dark` | Fonds clairs alternés |
| Sable | `#E2D3BC` | `--color-sand` | Bordures et fonds intermédiaires clairs |
| Argile | `#B8603A` | `--color-clay` | Accent clair ponctuel |
| Olive | `#5D6B3D` | `--color-olive` | Accent secondaire rare |

#### Couleurs fonctionnelles et variantes constatées

| Couleur | Rôle | Vigilance |
|---|---|---|
| `#120D09` · `#0A0705` · `#0C0806` · `#100B08` · `#17100B` · `#241610` · `#170D06` | Variantes de noir pour overlays, CTA et dégradés | À remplacer progressivement par `ink`/`night` + opacité |
| `#EAB45E` · `#F0BD72` · `#F5C67E` · `#E8AE62` · `#F0B664` · `#B96F1E` | Variantes d'or pour dégradés et ombres | À remplacer par `gold`/`goldlight` + opacité |
| `#26160C` | Titre des sections claires | Contraste 15,56:1 sur lin — à conserver |
| `#A3611F` | Accent ambre des sections claires (icônes, labels) | Contraste **4,36:1** sur lin : insuffisant pour du texte courant (AA ≥ 4,5:1). Utiliser `#8A5620` pour le texte, réserver `#A3611F` aux icônes et grands titres |
| `#25D366` | Vert officiel WhatsApp (SVG de marque) | Usage exclusif au logo WhatsApp |

#### Contrastes mesurés (WCAG 2.1)

| Combinaison | Ratio | Conformité |
|---|---|---|
| Crème `#F3DCB8` sur encre `#0E0A07` | 14,78:1 | AAA |
| Or `#DFA04B` sur encre `#0E0A07` | 8,70:1 | AAA |
| Or `#DFA04B` sur nuit `#1A120C` | 8,16:1 | AAA |
| Crème 70 % sur encre | 7,46:1 | AAA |
| Crème 60 % sur encre | 5,70:1 | AA |
| Titre `#26160C` sur lin `#F8F1E5` | 15,56:1 | AAA |
| Corps `#3A2416` sur lin `#F8F1E5` | 12,95:1 | AAA |
| Corps 70 % sur lin | 5,19:1 | AA |
| Accent `#A3611F` sur lin | 4,36:1 | **Échec AA pour texte normal** |

Règle : ne jamais descendre sous **60 % d'opacité** pour un texte crème sur fond sombre ni sous **70 %** pour un texte foncé sur fond clair.

#### Typographie et décoration

| Élément | Spécification |
|---|---|
| Typographie display | Fraunces (400–800, normal + italique), variable `--font-display` |
| Typographie corps | Manrope (400–800), variable `--font-sans` |
| Icônes | Lucide React + SVG officiels des marques ; aucun emoji |
| Vidéos | Lecture au clic uniquement, jamais d'autoplay, cadrage sans coupe de tête |
| Décoration | Reflets dorés animés (`shimmer-text`) réservés aux titres clés ; pas de débordement graphique, pas d'emoji |

### 7.2 Rythme des sections (accueil)

1. Hero plein écran — diaporama d'images, titre révélé mot à mot, carte flottante en 3D et compteurs animés
2. Bandeau défilant — noms des boissons et des services
3. Bande de signature — tradition, XWÉ FÀ, événements, livraison
4. **Catalogue en scène épinglée** — sept créations (3 boissons + 4 coffrets XWÉ FÀ) en fondu croisé piloté au scroll, avec grand numéro, index cliquable et barre de progression ; repli en cartes empilées sous 1024 px ou en `prefers-reduced-motion`
5. Ligne marquee inversée — signature « La tradition dans chaque dégustation »
6. **Récit collant** — trois chapitres (le geste, la matière, le partage) avec images en fondu au scroll ; cartes empilées sur mobile
7. **XWÉ FÀ en parallaxe** — grand visuel en mouvement, titre animé et accès à la collection
8. Galerie — cartes inclinées au survol (TiltCard)
9. Vidéo de présentation — lecteur contrôlé, aucun autoplay
10. **Commande directe** — trois étapes, moyens de paiement Fedapay (carte, MTN Moov, Celtiis) et WhatsApp, accès au panier
11. Prestations — services événementiels (nuit)
12. Témoignages — insert sombre
13. CTA final / contact — visuel en parallaxe et coordonnées (encre)

### 7.3 Inserts « Le Dossier » — pages secondaires uniquement

Une direction éditoriale distincte, inspirée d'un magazine patrimonial imprimé, est conservée **exclusivement** sur :

- **`/boissons`** — section « Tarifs officiels » (tableaux détail et grossiste) ;
- **`/prestations`** — section « Formules buffet » (trois fiches + panneau « NB — À savoir »).

| Rôle | Couleur | Usage / contraste |
|---|---|---|
| Papier | `#F5EFE2` | Fond des sections tarifs et formules |
| Papier profond | `#ECE3D2` | Fond alterné (`dossier-deep`) |
| Fiche | `#FFFDF7` | Fond des `archive-card` |
| Encre douce | `#1F1A14` | Texte principal — 15,07:1 sur papier |
| Indigo vodun | `#2B3A67` | Titres italiques, étiquettes, boutons — 9,63:1 sur papier ; 9,63:1 en texte papier sur indigo |
| Indigo profond | `#22305A` | Survol des boutons indigo |
| Terre de Kumasi | `#A24936` | Tampons, accents, notes — 5,17:1 sur papier |
| Mono | Police monospace système | Numéros de lot, `Fig. 01`, `§ 01`, notes de marge |
| Composants | — | `chapter-number` (chiffres en contour), `archive-card` (bordure cousue), `duotone`, `stamp`, `tag`, `margin-note`, `dossier-rule` |

Règle : l'or n'est jamais utilisé dans ces inserts papier ; il reste réservé aux sections sombres de l'accueil.

### 7.4 Historique de la décision design

| Date | Fait | Décision |
|---|---|---|
| Novembre 2026 | Design « Le Dossier » appliqué à l'accueil (commit `3a26a99`) | Essai non retenu |
| 24 novembre 2026 | Accueil restauré à son design noir/or d'origine (commit `ccf2f46`) | **Version retenue** |
| 24 novembre 2026 | « Le Dossier » conservé sur les seules pages Tarifs et Prestations | **Version retenue** |
| 30 novembre 2026 | Refonte complète de l'accueil : noir/or conservé, motions fortes (parallaxe, catalogue piloté au scroll, récit collant, titres mot à mot, TiltCard), commande directe et Fedapay | Version validée |
| 30 novembre 2026 | Refonte du catalogue de l'accueil : scène éditoriale épinglée à sept créations, index cliquable, repli mobile et `prefers-reduced-motion` en cartes empilées | **Version retenue** |

Toute évolution future de l'accueil doit partir du design noir/or animé, sauf validation écrite contraire du commanditaire. Le style « Le Dossier » reste interdit sur l'accueil.

### 7.5 Assainissement de la palette — actions réalisées

Un audit du code source (`src/**/*.tsx`, `globals.css`) avait relevé **38 valeurs hexadécimales distinctes**. Les corrections suivantes ont été appliquées et validées par un build de production :

| Action | Résultat |
|---|---|
| Déclaration des couleurs fonctionnelles comme tokens `@theme` | `--color-heading` `#26160C`, `--color-amber` `#A3611F`, `--color-amber-deep` `#8A5620`, `--color-paper`, `--color-paper-deep`, `--color-fiche`, `--color-vodun`, `--color-vodun-deep`, `--color-kumasi`, `--color-ink-soft` |
| Remplacement des valeurs codées en dur dans les composants | Toutes les classes `text-[#…]`, `border-[#…]`, `bg-[#…]`, `from-[#…]` remplacées par les utilitaires des tokens (`text-heading`, `text-cocoa`, `text-vodun`, `bg-ink`, `from-ink`, etc.) |
| Réduction des variantes de noir et d'or | Sept nuances de noir et six nuances d'or remplacées par `ink`/`night` et `gold`/`goldlight` avec opacité (`/70`, `/85`, `/98`…) |
| Contraste de l'ambre sur fond clair | `#A3611F` réservé aux icônes et grands titres (`text-amber`) ; `#8A5620` (`text-amber-deep`, `--color-amber-deep`) appliqué aux textes courants, `.eyebrow-dark` et `.link-line-dark` |
| `color-scheme` | `color-scheme: light` appliqué à `.section-light`, `.dossier`, `.dossier-deep`, `.card-light` et `.panel-light` ; `dark` conservé sur le reste du site |
| Theme color navigateur | `metadata.viewport.themeColor` aligné sur `#0E0A07` (`ink`) |

**État final :** les seules valeurs hexadécimales restantes sont les **22 déclarations de tokens** dans `@theme`, le `themeColor` de `layout.tsx` (contrainte technique Next.js) et le vert officiel `#25D366` du logo WhatsApp (marque déposée, usage exclusif). Aucune couleur n'est plus injectée directement dans un composant, hors logo WhatsApp.

Règle pour toute évolution : ajouter d'abord la teinte à la charte (section 7), la déclarer comme token, puis l'utiliser via son utilitaire. Aucune valeur en dur dans un composant.

---

## 8. Exigences techniques

| Domaine | Choix retenu |
|---|---|
| Framework | Next.js 16.2.6 (App Router, Turbopack), React 19.2.6, TypeScript 5.9 |
| Styles | Tailwind CSS 4.1 + CSS custom (`globals.css`), polices `next/font` (Fraunces, Manrope) |
| Animations | Framer Motion 14 (révélations mot à mot, crossfade hero, parallaxe `useScroll`, scène catalogue épinglée en fondu croisé, récit collant, compteurs, TiltCard) avec respect de `prefers-reduced-motion` et repli mobile |
| Icônes | Lucide React + SVG officiels des marques |
| Base de données | PostgreSQL Neon (Drizzle ORM), schéma pushé |
| Authentification | NextAuth v5 bêta, bcrypt |
| Paiement / notifications | Fedapay (carte + mobile money, API REST + callback serveur), Nodemailer (SMTP), Twilio, WhatsApp Business (clés à fournir) ; ancien Stripe conservé hors parcours public |
| Hébergement | Vercel (déploiement production, `vercel.json` avec cron quotidien `0 8 * * *`) |
| Images | Uniquement des fichiers locaux dans `public/images/` ; optimisation Next Image (AVIF/WebP), cache 1 an |
| Sécurité | En-têtes `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, HSTS ; rate limit mémoire 60 req/min/IP ; `.env` exclu de Git |
| SEO | `Organization`, `WebSite` (SearchAction), `Store` en JSON-LD ; **aucun `Product` sans prix valide** ; sitemap 16 URLs ; redirects 308 des anciennes URLs `/coffrets` ; robots.txt ; vérification GSC (fichier + meta) |
| Qualité | `npm run build`, `npm run lint`, `npm run typecheck` sans erreur ; Lighthouse SEO 100 / Best Practices 100 / Accessibilité ≥ 95 |

### 8.1 Variables d'environnement attendues

`DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `NEXT_PUBLIC_SITE_URL`, `FEDAPAY_SECRET_KEY`, `FEDAPAY_ENV` (`sandbox` par défaut, `live` en production), `STRIPE_SECRET_KEY` (legacy), `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `ADMIN_EMAIL`, `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM`, `SMS_API_URL`, `SMS_API_KEY`, `SMS_FROM`, `WHATSAPP_BUSINESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_VERIFY_TOKEN`, `CRON_SECRET`, `REMINDER_DAYS_AFTER`.

---

## 9. Recette et critères d'acceptation

Le site est considéré conforme lorsque :

1. Toutes les URLs de l'arborescence répondent en **HTTP 200** (vérifié en production).
2. Le sitemap contient **16 URLs**, dont `/xwe-fa/coffret-couple`, et aucune URL `/coffrets` ; les anciennes URLs `/coffrets*` répondent en **308** vers `/xwe-fa*`. Le sitemap est soumis dans Google Search Console.
3. Le build de production passe sur Vercel (le bug transitoire Turbopack/`next/font/google` peut nécessiter un second essai).
4. Les tarifs détail et grossistes et les 3 formules buffet sont visibles sans authentification.
5. Aucune vidéo ne démarre automatiquement ; les boutons Lecture/Pause fonctionnent ; les têtes ne sont pas coupées.
6. Aucun emoji n'est utilisé comme icône ; les icônes de marques sont les SVG officiels.
7. L'affichage est correct de 320 px à 1920 px ; navigation mobile fonctionnelle.
8. Aucune erreur bloquante dans la console navigateur ; `aria-current`, libellés de formulaire et textes alternatifs présents.
9. Lighthouse : SEO 100, Best Practices 100, Accessibilité ≥ 95.
10. Les données structurées ne contiennent que des types valides (pas de `Product` incomplet).
11. Les boutons WhatsApp ouvrent une conversation pré-remplie avec le bon message (produit, formule, demande générale).
12. Le panier affiche un sous-total exact pour les boissons, garde les coffrets XWÉ FÀ « sur devis », et le tunnel `/commande` propose Fedapay ou la confirmation WhatsApp sans prix caché.
13. Les animations fortes restent lisibles et performantes : `prefers-reduced-motion` désactive les mouvements, la scène catalogue et le récit collant deviennent des cartes empilées sous 1024 px, aucune vidéo ne démarre seule.
14. Les anciennes URLs `/coffrets` ne génèrent plus de contenu dupliqué : navigation, pied de page, fiches produits et sitemap ne contiennent aucun lien interne vers ces routes.

---

## 10. Planning indicatif (référentiel de réalisation)

| Phase | Livrable |
|---|---|
| 1. Cadrage | Validation de ce cahier, de l'orthographe du nom, de l'adresse et des visuels |
| 2. Design | Accueil noir/or refondu et animé (parallaxe, catalogue épinglé, récit collant, commande directe) + inserts « Le Dossier » sur Tarifs/Prestations, maquettes desktop/mobile, composants |
| 3. Intégration | Pages vitrine, catalogue, tarifs, XWÉ FÀ, prestations, galerie, location |
| 4. Contenus | Textes définitifs, photos, vidéos, traduction des sous-titres si besoin |
| 5. SEO & technique | Métadonnées, JSON-LD, sitemap, GSC, sécurité, performance |
| 6. Recette & mise en ligne | Checklist de recette, déploiement production, soumission sitemap |
| 7. Suivi | Indexation Google, ajustements, ajout de contenus (témoignages, avis, blog) |

---

## 11. Points en attente / réserves

| Point | Responsabilité | Impact |
|---|---|---|
| Orthographe du nom (FÀ-KÒ / FÀ-KÔ) | Commanditaire | Cohérence de marque et SEO |
| Adresse postale précise + Google Business Profile | Commanditaire | Fiche Google, plan, confiance |
| Nom de domaine propre (ex. `wafako.bj`) | Commanditaire | Autorité SEO, professionnalisme |
| Photos supplémentaires (produits, événements, équipe) — **jamais de photos Google Maps** | Commanditaire | Qualité visuelle |
| Compression des vidéos (~12 Mo) en 720p | Prestataire | Temps de chargement |
| Placeholders flous sur les images | Prestataire | Perception de vitesse |
| Clé secrète Fedapay réelle + compte marchand activé (`FEDAPAY_ENV=live`) | Commanditaire | Activation du paiement en ligne réel (sinon sandbox) |
| Clés réelles SMTP / Twilio / WhatsApp Business | Commanditaire | Activation des notifications transactionnelles |
| Création du 1ᵉʳ utilisateur `role="admin"` dans Neon | Commanditaire / Prestataire | Accès au back-office |
| Rich snippets `Product`/`Offer` avec les vrais prix | Prestataire | Affichage des prix dans Google (à faire valider après recette des erreurs GSC précédentes) |
| Relecture juridique des mentions légales et de la politique de confidentialité | Commanditaire | Conformité |
| Tests automatisés (Playwright) sur les parcours critiques | Prestataire | Non-régression |

---

## 12. Responsabilités, garantie et maintenance

### 12.1 Responsabilités par livrable

| Livrable | Prestataire | Commanditaire |
|---|---|---|
| Cadrage et contenus | Conseiller, structurer, rédiger les textes manquants | Fournir les textes officiels, les photos, valider l'orthographe du nom et l'adresse |
| Design | Produire les maquettes et composants | Valider l'accueil noir/or animé et les inserts papier avant intégration |
| Intégration des 16 pages | Développer, tester sur mobile et desktop | Relire les contenus et signaler les écarts |
| Hébergement et domaine | Configurer Vercel, le cron et les variables d'environnement (dont Fedapay) | Fournir l'accès au projet Vercel, le nom de domaine et les accès DNS |
| Services tiers (Fedapay, SMTP, Twilio, WhatsApp) | Intégrer les clés et le callback | Fournir les clés définitives et valider les comptes marchands |
| Référencement | Métadonnées, JSON-LD, sitemap, robots.txt, GSC | Valider la propriété GSC et soumettre le sitemap |
| Recette et mise en ligne | Fournir la checklist, corriger les anomalies, déployer | Exécuter la recette, signer la validation, demander l'indexation |

### 12.2 Garantie

- **Durée : 30 jours** à compter de la mise en ligne, sauf accord écrit contraire.
- Sont couverts : pannes bloquantes, liens morts, régressions suite à une modification du prestataire, erreurs d'affichage sur mobile, erreurs de build ou de déploiement.
- Sont exclus : modification de contenu demandée par le commanditaire, changement de design, ajout de fonctionnalité, incident chez un fournisseur tiers (Vercel, Neon, Google, WhatsApp), absence de clés ou d'accès.
- Les corrections couvertes sont réalisées **sans coût supplémentaire** dans un délai de 5 jours ouvrés suivant la notification écrite.

### 12.3 Maintenance

- **Maintenance corrective** : suivi des erreurs, mises à jour de sécurité de Next.js et des dépendances, surveillance des déploiements et du cron de rappel.
- **Maintenance évolutive** : toute nouvelle page, nouveau produit, nouvelle formule ou refonte graphique fait l'objet d'un devis séparé.
- **Hébergement / données** : Vercel (production) et base PostgreSQL Neon ; le commanditaire conserve la propriété des comptes et doit maintenir les accès actifs.
- **Sauvegardes** : à confirmer selon l'offre Neon retenue ; une exportation manuelle de la base est recommandée avant toute migration.
- **Indicateurs de suivi** : disponibilité du site, temps de réponse, erreurs JavaScript, indexation Google (Search Console).

### 12.4 Propriété et confidentialité

Le code source, la charte graphique et les contenus livrés appartiennent au commanditaire après paiement intégral. Les clés d'accès, mots de passe et secrets ne doivent jamais être versionnés dans Git ; ils sont stockés dans les variables d'environnement de Vercel et dans un gestionnaire de secrets du commanditaire.

---

## 13. Validation et signature

### 13.1 Validation par livrable

| Livrable | Date de remise | Date de validation | Nom / fonction | Signature | Commentaires |
|---|---|---|---|---|---|
| Cahier des charges v3.0 | | | | | |
| Accueil noir/or refondu et animé | | | | | |
| Panier, commande directe et Fedapay | | | | | |
| Pages catalogue, tarifs, XWÉ FÀ (coffrets unifiés) | | | | | |
| Formules buffet et location | | | | | |
| SEO, sitemap, Search Console | | | | | |
| Recette finale et mise en ligne | | | | | |

### 13.2 Acceptance finale

Je soussigné(e), représentant(e) de WA FÀ-KÒ, confirme que le site vitrine livré correspond au présent cahier des charges, aux contenus validés et aux critères de recette de la section 9.

| | |
|---|---|
| Nom et prénom | .................................................................................... |
| Fonction | .................................................................................... |
| Date | .................................................................................... |
| Signature | .................................................................................... |

Pour le prestataire : nom, date et signature ....................................................................................

---

## Annexe A — Mots-clés cibles (SEO)

`WA FÀ-KÒ`, `wafako`, `boissons traditionnelles Bénin`, `boissons traditionnelles Cotonou`, `Atan tchéké`, `Tchakpalo vivi`, `Tchoukoutou boss`, `coffrets cadeaux Cotonou`, `location calebasses Cotonou`, `prestations événementielles Bénin`, `location accessoires traditionnels Cotonou`, `boisson traditionnelle béninoise`, `coffret cadeau Bénin`, `dégustation traditionnelle Cotonou`, `patrimoine culturel béninois`.

## Annexe B — Sources du contenu

- Textes et descriptions transmis par le commanditaire (collection XWÉ FÀ, tarifs boissons, formules buffet et conditions NB).
- Catalogue de données de l'application : `src/data/catalog.ts`, `src/data/gallery.ts`.
- Direction artistique : `src/app/globals.css` (palette noir/or + bloc « LE DOSSIER »), `src/components/motion-kit.tsx` (animations réutilisables), `src/app/page.tsx` (accueil noir/or animé), `src/app/boissons/page.tsx` et `src/app/prestations/page.tsx` (inserts « Le Dossier »).
- Configuration des paiements : `src/lib/fedapay.ts`, `src/app/api/payment/fedapay/`, `docs/FEDAPAY.md`.
- Configuration de production : `next.config.ts`, `vercel.json`, `src/app/sitemap.ts`, `middleware.ts`, `src/app/layout.tsx`.

## Annexe C — Historique des versions

| Version | Date | Modifications |
|---|---|---|
| 1.0 | Novembre 2026 | Première rédaction : cadrage, contenus, arborescence, fonctionnalités |
| 2.0 | 24 novembre 2026 | Intégration du design « Le Dossier » comme direction artistique de l'accueil |
| 2.1 | 24 novembre 2026 | Correction après décision du commanditaire : accueil noir/or restauré, « Le Dossier » limité à `/boissons` et `/prestations`, ajout des responsabilités, garantie, maintenance, validation et signature |
| 2.2 | 24 novembre 2026 | Audit couleur : palette complète (tokens, rôles, usages), contrastes WCAG mesurés, règle d'opacité, plan d'assainissement des 38 valeurs hexadécimales constatées |
| 2.3 | 24 novembre 2026 | Application de l'assainissement : tokens fonctionnels, suppression des couleurs en dur, contraste ambre corrigé, `color-scheme` adapté aux sections claires, `themeColor` aligné |
| 3.0 | 30 novembre 2026 | Refonte complète de l'accueil noir/or (parallaxe, catalogue piloté au scroll, récit collant, titres animés, TiltCard), commande directe et paiement Fedapay, suppression de l'espace `/coffrets` au profit de XWÉ FÀ seul avec redirections 308, documentation mise à jour |
| 3.1 | 30 novembre 2026 | Refonte de la section catalogue : scène éditoriale épinglée (7 créations), index cliquable, copie corrigée, repli mobile et reduced-motion |
| 3.2 | 30 novembre 2026 | Remplacement de la copie marketing visible par les phrases exactes transmises : collection XWÉ FÀ sur `/xwe-fa` et fiches, citation buffets sur `/prestations`, tarifs de location complets sur `/location`, harmonisation des pages accueil, boissons, galerie et à propos ; slugs, redirections et prix boissons inchangés |
| 3.3 | 30 novembre 2026 | Rendu plus imposant : hero fixe en parallaxe (fin du diaporama), titres surdimensionnés, bande manifeste inversée or/encre sur `/xwe-fa`, chiffres architecturaux derrière les titres (`04`, `03`, `01 à 10`), tarifs de location en tableau typographique, respiration accrue entre les sections, animation unique par écran et CTA final isolé |
| 3.4 | 30 novembre 2026 | Retrait de tous les signes perçus comme générés automatiquement : traits dorés `::before`/`::after` devant les sur-titres et variantes associées, séparateurs `·` dans les libellés, doublon de CTA sur `/galerie`, phrases marketing répétées, libellés modèles (« Formule 01 », « Comment ça marche », etc.), symbole `₣` remplacé par `03`, avis de démonstration supprimés de l'API et de la base, état vide explicite à la place de « 0 avis · Cotonou » et de la note « — ». Les phrases source validées, les slugs, les redirections 308 et les prix boissons restent inchangés |
| 3.5 | 3 décembre 2026 | Remplacement des descriptions marketing des boissons par les textes officiels du commanditaire : Atan Tchéké présenté comme vin de palme issu de la sève du palmier, Tchakpalo Vîvî comme boisson sucrée à base de maïs et de sucre, Tchoukoutou Boss comme bière traditionnelle fermentée à base de mil. Champs `subtitle`, `shortDescription`, `description`, `story` et `composition` réécrits mot pour mot, profils de dégustation corrigés (fin du « céréalier » appliqué au vin de palme). Slugs, noms affichés, formats, prix et notes de commande inchangés |
