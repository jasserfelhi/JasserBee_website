# JasserBee — جاسر بي

Site officiel de **JasserBee**, marque tunisienne de miel naturel et de produits de la ruche.
« من عالم الإعلامية إلى عالم النحل 🐝 »

- **Site bilingue** : arabe (langue principale, RTL) et français (LTR), changement instantané sans rechargement.
- **100 % statique** : React + Vite, aucun backend, aucune base de données, aucun paiement en ligne.
- **Commandes via WhatsApp** : le site prépare un message clair, l’envoi reste manuel.
- **Prêt pour jasserbeee.tn** : Cloudflare Pages ou GitHub Pages.

---

## 1. Démarrage rapide

Prérequis : **Node.js 18+** (testé avec Node 24) et npm.

```bash
npm install
npm run dev
```

Vite ouvre le site sur `http://localhost:5173`.

### Vérifier et construire

```bash
npm run check     # vérifie les fichiers, les traductions AR/FR et les images
npm run build     # génère dist/ + dist/404.html (fallback SPA GitHub Pages)
npm run preview   # prévisualise le build local sur http://localhost:4173
```

---

## 2. Personnalisation avant mise en ligne

### a) Numéro WhatsApp ⚠️

Ouvrir `src/data/site.js` et renseigner :

```js
whatsappNumber: '216XXXXXXXX', // format international, sans +, sans espaces
```

Tant que ce champ reste vide, les boutons ouvrent WhatsApp avec le message prêt et laissent
choisir le destinataire. **Aucun numéro n’est inventé.**

### b) Prix et disponibilité ⚠️

Ouvrir `src/data/products.js` :

```js
price: null,        // remplacer par un nombre, ex. 45 (en DT)
stock: 'onRequest', // 'inStock' | 'onRequest' | 'outOfStock'
```

- `price: null` affiche automatiquement « السعر عند الطلب / Prix sur demande ».
- Dès qu’un prix réel est saisi, le total du panier se calcule automatiquement en DT.
- Ne renseignez que des prix et disponibilités réellement confirmés.

### c) Logo et photo du fondateur

Les fichiers fournis sont déjà en place, **sans modification** :

| Élément | Chemin | Remarque |
| --- | --- | --- |
| Logo officiel | `public/images/brand/jasserbee-logo.jpg` | Remplacer le fichier par le logo définitif (mêmes proportions recommandées). |
| Photo du fondateur | `public/images/brand/jasser-felhi.jpg` | Remplacer par la photo définitive. |

Le logo est affiché sur une plaque blanche pour rester lisible sur tous les fonds.
Aucune retouche, recréation ou modification du logo n’est effectuée par le site.

### d) Réseaux sociaux

Dans `src/data/site.js`, le tableau `socials` contient Facebook, Instagram et TikTok.
Les URL actuelles sont celles fournies :

- https://www.facebook.com/JasserBee
- https://www.instagram.com/jass.erbee/
- https://www.tiktok.com/@jasserbee

### e) Textes, produits et articles

| Contenu | Fichier |
| --- | --- |
| Textes de l’interface (arabe) | `src/i18n/ar.js` |
| Textes de l’interface (français) | `src/i18n/fr.js` |
| Produits | `src/data/products.js` |
| Catégories | `src/data/categories.js` |
| Articles du blog | `src/data/blog.js` |
| Galerie | `src/data/gallery.js` |
| Coordonnées, slogan, logo | `src/data/site.js` |

Les textes éditoriaux sont bilingues : `{ ar: '…', fr: '…' }`.
Le script `npm run check` vérifie que les deux langues ont exactement les mêmes clés.

### f) Photos

Les photos actuelles sont des images libres de droits (Unsplash), téléchargées localement dans
`public/images/`. Elles servent de **visuels de démonstration**.

Pour utiliser les vraies photos JasserBee, remplacez simplement les fichiers en conservant
les noms, ou adaptez les chemins dans `src/data/`. Formats conseillés :

- hero / sections : 1600–2000 px de large, JPEG optimisé ;
- produits : ratio 4/3 ou 1/1, 1200 px ;
- galerie : 1200–1600 px ;
- logo : conserver le fichier d’origine.

---

## 3. Structure du projet

```text
JasserBeeWebsite/
├─ index.html                  # SEO, polices, JSON-LD, restauration SPA
├─ public/
│  ├─ images/                  # photos locales + logo + portrait
│  ├─ _redirects               # fallback Cloudflare Pages
│  ├─ _headers                 # en-têtes de sécurité / cache
│  ├─ CNAME                    # jasserbeee.tn
│  ├─ robots.txt
│  ├─ sitemap.xml
│  └─ favicon.svg / site.webmanifest
├─ scripts/
│  ├─ check-project.mjs        # contrôle structure / traductions / images
│  └─ postbuild.mjs            # copie dist/index.html → dist/404.html
└─ src/
   ├─ components/              # UI, layout, accueil, produit, blog
   ├─ context/                 # panier, notifications
   ├─ data/                    # site, produits, catégories, galerie, blog
   ├─ hooks/                   # SEO, verrouillage du défilement
   ├─ i18n/                    # AR/FR + contexte de langue
   ├─ pages/                   # 9 pages
   ├─ styles/                  # base, layout, composants, pages
   ├─ utils/                   # WhatsApp, texte
   ├─ App.jsx
   └─ main.jsx
```

### Routes

| Route | Page |
| --- | --- |
| `/` | Accueil |
| `/boutique` | Boutique (recherche, filtres, tri) |
| `/produit/:slug` | Fiche produit |
| `/a-propos` | Notre histoire |
| `/blog` | Articles |
| `/blog/:slug` | Article |
| `/contact` | Contact + FAQ |
| `/panier` | Panier et commande WhatsApp |
| `*` | Page 404 |

---

## 4. Fonctionnalités

- Navigation complète, menu mobile accessible (Échap, focus piégé, verrouillage du scroll).
- Langue arabe par défaut, RTL, mémorisée dans `localStorage` ; bascule FR instantanée.
- Produits chargés depuis `src/data/products.js`.
- Recherche bilingue (accents et diacritiques arabes normalisés), filtres par catégorie, tri.
- Panier persistant (`localStorage`) : quantités, suppression, total automatique en DT.
- Message de commande WhatsApp généré à partir du panier et des coordonnées facultatives.
- Formulaire de contact qui **n’envoie rien** : il ouvre WhatsApp avec le message prêt.
- Galerie avec visionneuse clavier (Échap, flèches).
- SEO : titres/descriptions par page, Open Graph, canonical, JSON-LD, `robots.txt`, `sitemap.xml`.
- Accessibilité : lien d’évitement, libellés ARIA, focus visible, `prefers-reduced-motion`.
- Responsive mobile / tablette / desktop, images `loading="lazy"` hors hero.

**Ce que le site ne fait pas (volontairement)** : pas de paiement en ligne, pas de stock réel,
pas de certifications ou d’analyses inventées, pas de numéro de téléphone fictif.

---

## 5. Déploiement

### Cloudflare Pages (recommandé pour jasserbeee.tn)

1. Connecter le dépôt GitHub/GitLab à Cloudflare Pages.
2. Build command : `npm run build`
3. Output directory : `dist`
4. Ajouter le domaine `jasserbeee.tn` (et `www`) dans Cloudflare.
5. `public/_redirects` gère déjà les routes SPA ; `public/CNAME` contient le domaine.

### GitHub Pages

1. Pousser le projet sur GitHub.
2. Build command : `npm run build`
3. Publish directory : `dist`
4. Si le site est servi depuis un sous-dossier (`https://user.github.io/repo/`), construire avec :

   ```bash
   VITE_BASE=/nom-du-repo/ npm run build
   ```

   Sous PowerShell :

   ```powershell
   $env:VITE_BASE="/nom-du-repo/"; npm run build
   ```

5. `dist/404.html` est généré automatiquement : une URL profonde affiche l’application et React Router lit la route demandée.
6. Pour le domaine personnalisé, `public/CNAME` (`jasserbeee.tn`) est copié dans `dist/`.

Les chemins d’images passent par la base Vite : un build en sous-dossier (`VITE_BASE`) reste donc fonctionnel.

### Après le déploiement

- Vérifier `https://jasserbeee.tn/robots.txt` et `/sitemap.xml`.
- Soumettre le sitemap dans Google Search Console.
- Tester le changement AR/FR, le panier, un produit, un article, le formulaire WhatsApp.
- Remplacer les visuels de démonstration par les photos réelles.

---

## 6. Notes techniques

- React 18, React Router 6 (`BrowserRouter`), Vite 5.
- Aucune dépendance UI externe : icônes SVG maison, CSS organisé en quatre couches.
- Palette : `#F2B705`, `#F6F0E5`, `#30251C`, `#FFFFFF`, `#687747`, `#171717`.
- Polices : El Messiri + Tajawal (arabe), Fraunces + Manrope (français), via Google Fonts.
- Les images de démonstration proviennent d’Unsplash (licence libre) et sont stockées localement.
- `npm run build` copie `index.html` vers `dist/404.html` pour le fallback GitHub Pages.
- Les images publiques sont préfixées par `import.meta.env.BASE_URL` (`src/utils/asset.js`) pour supporter un déploiement en sous-dossier.

---

## 7. Checklist avant mise en ligne

- [ ] Numéro WhatsApp renseigné dans `src/data/site.js`.
- [ ] Prix et disponibilités réels dans `src/data/products.js` (sinon laisser `null` / `onRequest`).
- [ ] Logo définitif et photo du fondateur en place.
- [ ] Photos réelles du rucher ajoutées.
- [ ] Coordonnées et réseaux sociaux vérifiés.
- [ ] `npm run check` sans erreur.
- [ ] `npm run build` réussi.
- [ ] Test mobile, panier et WhatsApp effectué.
