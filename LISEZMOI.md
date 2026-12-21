# Site One Page AZHA — v2 (cahier des charges + charte v2)

## Contenu
- `index.html` : le site (7 sections du cahier des charges)
- `css/style.css` : palette et typographies de la charte (Cormorant Garamond, Arial, Montserrat)
- `fonts/` : polices hébergées sur le site (aucun appel à Google, donc rien à déclarer côté cookies)
- `js/main.js` : menu fixe et hamburger, défilement fluide, vérification du formulaire
- `contact.php` : envoi du formulaire par e-mail, avec anti-spam (champ piège, délai minimum, limite par IP)
- `mentions-legales.html`, `confidentialite.html` : à compléter
- `assets/` : logo site web (en-tête), logo secondaire (pied de page), monogramme (favicon + élément graphique), en doré plat #CAB575

## À compléter avant la mise en ligne
1. **Coordonnées** : rechercher `contact@azha.fr`, `06 00 00 00 00`, `+33600000000`, `Ville, pays` dans `index.html` (contact, pied de page, bloc JSON-LD dans le head).
2. **contact.php** : `DESTINATAIRE` (adresse pro d'AZHA) et `EXPEDITEUR` (adresse du domaine du site).
3. **Réseaux sociaux** : liens Instagram, TikTok, LinkedIn (2 endroits).
4. **Photos** (Amandine) : remplacer chaque `<div class="photo photo-vide" …>` par
   `<div class="photo"><img src="assets/photos/xxx.webp" alt="description" width="…" height="…"></div>`
   Format WebP, 1200 px de large maximum.
5. **Textes à valider** : parcours d'Amandine, descriptions des 6 prestations, présentation et modalités des ateliers (commentaires « À VALIDER » dans le code).
6. **Avis clients** : 3 témoignages réels et autorisés ; retirer la classe `a-remplacer`.
7. **Domaine** : ajouter la balise `canonical` (commentée dans le head).
8. **Mentions légales / confidentialité** : compléter les crochets (statut, adresse, SIRET, hébergeur).
9. **Logos SVG** : remplacer les PNG par les SVG du drive de Sokhna quand ils sont disponibles (mêmes noms de fichier, extension .svg).

## Mise en ligne
Hébergement PHP mutualisé avec SSL gratuit (Let's Encrypt), par exemple Hostinger, o2switch, OVH.
Envoyer tout le dossier dans `public_html`. Le nom de domaine doit être enregistré au nom d'Amandine.
