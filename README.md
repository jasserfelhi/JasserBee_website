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
├─ .github/workflows/
│  └─ deploy.yml               # build + déploiement GitHub Pages
├─ public/
│  ├─ images/                  # photos locales + logo + portrait
│  ├─ _redirects               # fallback Cloudflare Pages
│  ├─ _headers                 # en-têtes de sécurité / cache
│  ├─ robots.txt
│  ├─ sitemap.xml
│  └─ favicon.svg / site.webmanifest
├─ scripts/
│  ├─ check-project.mjs        # contrôle structure / traductions / images
│  └─ postbuild.mjs            # 404.html, URL publique, base du manifeste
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

### GitHub Pages (configuration automatique)

Le dépôt contient `.github/workflows/deploy.yml`. À chaque push sur `main` :

1. `npm ci` puis `npm run check` ;
2. le workflow bascule la source Pages sur **GitHub Actions** si nécessaire ;
3. le site est construit avec la bonne base (`/JasserBee_website/` par défaut) ;
4. `dist/` est publié sur GitHub Pages.

URL actuelle : **https://jasserfelhi.github.io/JasserBee_website/**

Le workflow calcule automatiquement `VITE_BASE`, `VITE_SITE_URL`, le `404.html`
et le manifeste PWA. Aucune commande manuelle n’est nécessaire.

> Si le premier run échoue à l’étape « Utiliser GitHub Actions comme source Pages »
> (permissions restreintes), ouvrir **Settings → Pages → Build and deployment →
> Source : GitHub Actions**, puis relancer le workflow.

#### Domaine personnalisé `jasserbeee.tn`

1. Acheter / déléguer le domaine, puis configurer le DNS :
   - `A` pour `@` : `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` ;
   - `CNAME` pour `www` : `jasserfelhi.github.io`.
2. Dans GitHub : **Settings → Secrets and variables → Actions → Variables →
   New repository variable** :
   - nom : `PAGES_CUSTOM_DOMAIN`
   - valeur : `jasserbeee.tn`
3. Relancer le workflow. La base passe à `/`, `dist/CNAME` est créé et les URL
   canoniques / OG / sitemap utilisent `https://jasserbeee.tn`.
4. Dans **Settings → Pages**, vérifier le domaine personnalisé puis activer
   **Enforce HTTPS** (le certificat peut prendre quelques minutes).

Tant que `PAGES_CUSTOM_DOMAIN` n’est pas défini, le site reste accessible sur
l’URL GitHub Pages et n’essaie pas de forcer un domaine non configuré.

### Cloudflare Pages (alternative)

1. Connecter le dépôt GitHub/GitLab à Cloudflare Pages.
2. Build command : `npm run build`
3. Output directory : `dist`
4. Ajouter le domaine `jasserbeee.tn` (et `www`) dans Cloudflare.
5. `public/_redirects` gère les routes SPA côté Cloudflare.

### Vérifications locales d’un build « sous-dossier »

```bash
# PowerShell
$env:VITE_BASE="/JasserBee_website/"; $env:VITE_SITE_URL="https://jasserfelhi.github.io/JasserBee_website"; npm run build; npm run preview
```

Les chemins d’images passent par la base Vite (`src/utils/asset.js`) : le même
code fonctionne à la racine (`jasserbeee.tn`) ou dans un sous-dossier GitHub Pages.

### Après le déploiement

- Vérifier `/robots.txt` et `/sitemap.xml` sur l’URL publique.
- Tester une URL profonde (ex. `/boutique`, `/blog`) : le `404.html` sert le fallback SPA.
- Tester le changement AR/FR, le panier, un produit, un article, le formulaire WhatsApp.
- Soumettre le sitemap dans Google Search Console.

---

## 6. Notes techniques

- React 18, React Router 6 (`BrowserRouter`), Vite 5.
- Aucune dépendance UI externe : icônes SVG maison, CSS organisé en quatre couches.
- Palette : `#F2B705`, `#F6F0E5`, `#30251C`, `#FFFFFF`, `#687747`, `#171717`.
- Polices : El Messiri + Tajawal (arabe), Fraunces + Manrope (français), via Google Fonts.
- Les photos du rucher et de l’atelier sont les photos réelles JasserBee, optimisées localement.
- `npm run build` copie `index.html` vers `dist/404.html` pour le fallback GitHub Pages.
- Les images publiques sont préfixées par `import.meta.env.BASE_URL` (`src/utils/asset.js`) pour supporter un déploiement en sous-dossier.

---

## 7. Checklist avant mise en ligne

- [ ] Numéro WhatsApp renseigné dans `src/data/site.js`.
- [ ] Prix et disponibilités réels dans `src/data/products.js` (sinon laisser `null` / `onRequest`).
- [ ] Logo définitif et photo du fondateur en place.
- [x] Photos réelles du rucher ajoutées.
- [ ] Variable `PAGES_CUSTOM_DOMAIN` et DNS configurés (si domaine personnalisé).
- [ ] Coordonnées et réseaux sociaux vérifiés.
- [ ] `npm run check` sans erreur.
- [ ] `npm run build` réussi.
- [ ] Test mobile, panier et WhatsApp effectué.
