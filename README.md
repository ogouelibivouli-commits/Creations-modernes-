# CRÉATIONS MODERNE

Boutique de décoration en ligne destinée au marché gabonais. Devise : XAF.

## Stack
- Cloudflare Pages (site et fonctions API)
- Cloudflare D1 (catalogue et commandes)
- HTML, CSS et JavaScript sans framework

## Installation locale
1. Installer Node.js.
2. Exécuter `npm install`.
3. Créer une base D1 Cloudflare et exécuter `schema.sql`.
4. Remplacer `REMPLACER_PAR_ID_D1` dans `wrangler.toml` par l'identifiant D1.
5. Exécuter `npm run dev`.

## Déploiement
Configurer la base D1 dans les paramètres Cloudflare Pages (binding nommé `DB`) et lancer le déploiement depuis la branche `main`.

## État de cette version
Cette version comprend une vitrine responsive, un catalogue initial, un panier et l'enregistrement des commandes dans D1. Les paiements Airtel Money / Moov Money ne sont pas encore automatisés. Il faut remplacer les produits et visuels de démonstration, puis ajouter une authentification administrateur avant toute gestion privée du catalogue ou des commandes. Ne pas saisir de vraies clés API dans le dépôt.
