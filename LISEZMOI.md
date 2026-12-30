# Site One Page AZHA — v3 (cahier des charges v2 + charte finale)

## Contenu
- `index.html` : le site (7 sections du cahier des charges)
- `css/style.css` : palette de la charte (doré #C7AB58, brun #452828, ivoire #F7F4EE) et typographies (titres Georgia Pro Cond, texte Arial, menu et boutons Arial Bold)
- `js/main.js` : menu fixe et hamburger, défilement fluide, vérification du formulaire
- `contact.php` : envoi du formulaire par e-mail, avec anti-spam (champ piège, délai minimum, limite par IP)
- `mentions-legales.html`, `confidentialite.html` : à compléter
- `assets/` : logo site web V3 (en-tête), logo principal V1 (pied de page), monogramme (favicon + élément graphique), en doré plat #C7AB58

## Intégré (dossier Drive de Sokhna, 29/12/2026)
- Textes éditoriaux de toutes les sections, SEO (title + meta description), coordonnées (Ris-Orangis, 06 29 46 32 89)
- Liens Instagram, TikTok, LinkedIn, Linktree
- 12 photos converties en WebP (`assets/photos/`), logos officiels sur fond transparent
- Mentions légales : EI Amandine Teteya, SIREN 884 417 171

## Reste à faire avant la mise en ligne
1. **E-mail professionnel d'AZHA** (à confirmer avec Amandine) :
   - `contact.php` ligne 11 : `DESTINATAIRE`
   - `index.html` : décommenter le bloc E-mail dans la section Contact
   - `mentions-legales.html` : remplacer « [à confirmer] »
2. **Avis clients** : les 3 témoignages du document sont marqués comme illustrations. Les remplacer par de vrais avis autorisés, puis supprimer la ligne `note-temoignages` dans index.html.
3. **Photos** : le dossier Drive les indique comme générées par IA pour la présentation. Les remplacer par les photos professionnelles d'Amandine (surtout son portrait dans « À propos »), mêmes noms de fichiers, format WebP.
4. **SIREN** : vérifier sur l'extrait officiel.
5. **Hébergeur** et **domaine** : compléter mentions-legales.html et la balise canonical.
6. **Police Georgia Pro Cond** : payante (Monotype). Sans licence, le site affiche Georgia.

## Mise en ligne
Hébergement PHP mutualisé avec SSL gratuit (Let's Encrypt), par exemple Hostinger, o2switch, OVH.
Envoyer tout le dossier dans `public_html`. Le nom de domaine doit être enregistré au nom d'Amandine.
