/**
 * Produits JasserBee.
 *
 * ⚠️ PRIX ET DISPONIBILITÉ
 * - `price: null` affiche automatiquement « السعر عند الطلب / Prix sur demande ».
 *   Remplacez `null` par un nombre (ex. 45) dès que le prix réel est confirmé.
 * - `stock` accepte : 'inStock' | 'onRequest' | 'outOfStock'.
 *   La valeur par défaut est 'onRequest' pour ne rien affirmer d'inventé.
 *
 * Les textes sont bilingues : { ar: '…', fr: '…' }.
 */
export const products = [
  {
    id: 'miel-fleurs-sauvages',
    slug: 'miel-fleurs-sauvages',
    category: 'miel',
    featured: true,
    name: {
      ar: 'عسل الزهور البرية',
      fr: 'Miel de fleurs sauvages',
    },
    tagline: {
      ar: 'توازن بين الحلاوة والدفء',
      fr: 'Un équilibre entre douceur et caractère',
    },
    description: {
      ar: 'عسل متعدد الأزهار من مراعي تونس، بلون ذهبي ومذاق متوازن يناسب الفطور والاستعمال اليومي.',
      fr: 'Un miel toutes fleurs issu des campagnes tunisiennes. Sa robe dorée et son goût équilibré accompagnent le quotidien.',
    },
    longDescription: {
      ar: 'عسل الزهور البرية هو عسل متعدد المصادر، يتغذى النحل فيه على أزهار مختلفة حسب الموسم والمنطقة. هذا التنوع يعطي كل دفعة لوناً وعبقاً خاصاً بها، مع مذاق دافئ غير قاسٍ. نستخرجه ونعبّئه بعناية، ونتركه على حاله من دون إضافات.',
      fr: "Le miel toutes fleurs provient de plusieurs sources florales, butinées selon la saison et le territoire. Cette diversité donne à chaque récolte sa couleur et son parfum, avec un goût chaleureux et sans excès. Nous l'extrayons et le conditionnons avec soin, sans rien y ajouter.",
    },
    image: '/images/products/miel-fleurs-sauvages.jpg',
    alt: {
      ar: 'عسل ذهبي يسيل من مغرفة خشبية',
      fr: 'Miel doré qui coule d’une cuillère en bois',
    },
    weight: { ar: '500 غ', fr: '500 g' },
    price: null, // ← prix réel à renseigner
    stock: 'onRequest',
    benefits: [
      { ar: 'من مراعي تونس', fr: 'Des campagnes tunisiennes' },
      { ar: 'تعبئة بعناية', fr: 'Conditionné avec soin' },
      { ar: 'من دون إضافات', fr: 'Sans additifs' },
    ],
  },
  {
    id: 'miel-romarin',
    slug: 'miel-romarin',
    category: 'miel',
    featured: true,
    name: {
      ar: 'عسل الإكليل',
      fr: 'Miel de romarin',
    },
    tagline: {
      ar: 'عبق الجبل في برطمان',
      fr: 'Le parfum de la montagne en pot',
    },
    description: {
      ar: 'عسل أحادي المصدر من أزهار الإكليل، بمذاق عشبي واضح وعبق مميز.',
      fr: 'Un miel monofloral de romarin, au goût herbacé net et au parfum reconnaissable.',
    },
    longDescription: {
      ar: 'في موسم إزهار الإكليل، تعمل النحلات على رحيق نوع واحد من الأزهار تقريباً، ما يعطي عسلاً بمذاق عشبي مميز. اللون قد يختلف من دفعة لأخرى حسب المنطقة والموسم، وهذا طبيعي في العسل الحر.',
      fr: "Pendant la floraison du romarin, les abeilles butinent principalement une même famille de fleurs, ce qui donne un miel au caractère herbacé marqué. La couleur peut varier d'une récolte à l'autre selon le territoire et la saison : c'est naturel pour un miel brut.",
    },
    image: '/images/products/miel-romarin.jpg',
    alt: {
      ar: 'برطمان زجاجي فيه عسل بلون عنبري',
      fr: 'Pot en verre rempli de miel ambré',
    },
    weight: { ar: '500 غ', fr: '500 g' },
    price: null, // ← prix réel à renseigner
    stock: 'onRequest',
    benefits: [
      { ar: 'إنتاج موسمي', fr: 'Production de saison' },
      { ar: 'مذاق عشبي', fr: 'Profil herbacé' },
      { ar: 'من دون إضافات', fr: 'Sans additifs' },
    ],
  },
  {
    id: 'miel-fleurs-oranger',
    slug: 'miel-fleurs-oranger',
    category: 'miel',
    featured: true,
    name: {
      ar: 'عسل زهر البرتقال',
      fr: "Miel de fleurs d'oranger",
    },
    tagline: {
      ar: 'حلاوة ناعمة وعبق الحمضيات',
      fr: 'Douceur et parfum d’agrumes',
    },
    description: {
      ar: 'عسل فاتح اللون من أزهار الحمضيات، بمذاق ناعم وعبق زهري.',
      fr: 'Un miel clair issu des fleurs d’agrumes, au goût délicat et au parfum floral.',
    },
    longDescription: {
      ar: 'موسم قصير وعبق لا يُنسى: عسل زهر البرتقال يُجمع عند إزهار الحمضيات، ويتميز بمذاق ناعم ولون فاتح. الموسم قصير بطبيعته، وكل دفعة تحمل بصمة السنة والمنطقة.',
      fr: "Une floraison courte et un parfum inoubliable : le miel de fleurs d'oranger est récolté au moment des agrumes. Il se distingue par sa douceur et sa robe claire. La saison est brève par nature, et chaque récolte porte l'empreinte de l'année et du terroir.",
    },
    image: '/images/products/miel-fleurs-oranger.jpg',
    alt: {
      ar: 'برطمانات عسل ذهبية مصفوفة على رف',
      fr: 'Pots de miel doré alignés sur une étagère',
    },
    weight: { ar: '500 غ', fr: '500 g' },
    price: null, // ← prix réel à renseigner
    stock: 'onRequest',
    benefits: [
      { ar: 'مذاق ناعم', fr: 'Goût délicat' },
      { ar: 'لون فاتح', fr: 'Robe claire' },
      { ar: 'موسم قصير', fr: 'Saison courte' },
    ],
  },
  {
    id: 'miel-sidr',
    slug: 'miel-sidr',
    category: 'miel',
    featured: true,
    name: {
      ar: 'عسل السدر',
      fr: 'Miel de jujubier (Sidr)',
    },
    tagline: {
      ar: 'مذاق عميق للمناسبات الخاصة',
      fr: 'Un goût profond pour les grandes occasions',
    },
    description: {
      ar: 'عسل غني المذاق من أزهار السدر، بلون داكن وشخصية قوية.',
      fr: 'Un miel de caractère issu des fleurs de jujubier, à la robe sombre et au goût profond.',
    },
    longDescription: {
      ar: 'عسل السدر معروف بمذاقه العميق ولونه الداكن. يُجمع من أزهار شجر السدر في مناطق تونسية محددة، ويبقى مرتبطاً بالموسم وبظروف الإنتاج. يُقدَّم عادةً في المناسبات أو مع أجبان قوية المذاق.',
      fr: "Le miel de jujubier est apprécié pour son goût profond et sa robe sombre. Il provient des fleurs de jujubier dans des zones tunisiennes précises, et reste lié à la saison et aux conditions de production. On le sert volontiers lors d'occasions particulières ou avec des fromages de caractère.",
    },
    image: '/images/products/miel-sidr.jpg',
    alt: {
      ar: 'عسل داكن في كوب مع ملعقة',
      fr: 'Miel ambré foncé dans une tasse avec une cuillère',
    },
    weight: { ar: '500 غ', fr: '500 g' },
    price: null, // ← prix réel à renseigner
    stock: 'onRequest',
    benefits: [
      { ar: 'شخصية قوية', fr: 'Caractère affirmé' },
      { ar: 'لون داكن', fr: 'Robe foncée' },
      { ar: 'موسمي', fr: 'Produit de saison' },
    ],
  },
  {
    id: 'rayon-de-miel',
    slug: 'rayon-de-miel',
    category: 'ruche',
    featured: false,
    name: {
      ar: 'شهد العسل',
      fr: 'Rayon de miel',
    },
    tagline: {
      ar: 'العسل كما بنته النحلة',
      fr: 'Le miel tel que l’abeille l’a bâti',
    },
    description: {
      ar: 'قطعة شهد طبيعية من الخلية، تُقدَّم مع الخبز المحمّص أو ضمن طبق جبن.',
      fr: 'Un morceau de rayon naturel, à servir avec du pain grillé ou sur un plateau de fromages.',
    },
    longDescription: {
      ar: 'الشهد هو العسل داخل خلاياه الشمعية، كما بنته النحلة. قطعة واحدة تكفي لتقديم أصيل على طاولة الفطور أو ضمن طبق جبن. الوزن والشكل يختلفان من قطعة لأخرى، ويمكنك طلب التفاصيل عبر واتساب قبل الطلب.',
      fr: "Le rayon, c'est le miel dans ses alvéoles de cire, tel que l'abeille l'a construit. Un seul morceau suffit pour une présentation authentique au petit-déjeuner ou sur un plateau de fromages. Le poids et la forme varient d'un morceau à l'autre ; demandez les détails via WhatsApp avant de commander.",
    },
    image: '/images/products/rayon-de-miel.jpg',
    alt: {
      ar: 'قطعة شهد ذهبية مليئة بالعسل',
      fr: 'Morceau de rayon doré rempli de miel',
    },
    weight: { ar: 'حسب القطعة', fr: 'Selon la pièce' },
    price: null, // ← prix réel à renseigner
    stock: 'onRequest',
    benefits: [
      { ar: 'شهد طبيعي', fr: 'Rayon naturel' },
      { ar: 'تقديم أصيل', fr: 'Présentation authentique' },
      { ar: 'وزن متغيّر', fr: 'Poids variable' },
    ],
  },
  {
    id: 'coffret-cadeau',
    slug: 'coffret-cadeau',
    category: 'coffrets',
    featured: false,
    name: {
      ar: 'علبة هدايا JasserBee',
      fr: 'Coffret cadeau JasserBee',
    },
    tagline: {
      ar: 'هدية بلمسة تونسية',
      fr: 'Un cadeau à la touche tunisienne',
    },
    description: {
      ar: 'علبة هدايا أنيقة تُركَّب حسب اختيارك من منتجات JasserBee المتوفرة.',
      fr: 'Un coffret élégant composé selon vos envies, parmi les produits JasserBee disponibles.',
    },
    longDescription: {
      ar: 'فكرة هدية بسيطة وأصيلة: نختار معك المنتجات المناسبة للمناسبة، وننسّق العلبة والتغليف عبر واتساب. التركيبة والسعر يُحدَّدان حسب اختيارك والموسم.',
      fr: "Une idée cadeau simple et authentique : nous choisissons avec vous les produits adaptés à l'occasion, puis nous composons le coffret et son emballage via WhatsApp. La composition et le prix sont définis selon vos choix et la saison.",
    },
    image: '/images/products/coffret-cadeau.jpg',
    alt: {
      ar: 'تشكيلة عسل وشهد على طاولة خشبية',
      fr: 'Assortiment de miel et de rayon sur une table en bois',
    },
    weight: { ar: 'علبة', fr: 'Coffret' },
    price: null, // ← prix réel à renseigner
    stock: 'onRequest',
    benefits: [
      { ar: 'تركيبة حسب اختيارك', fr: 'Composition sur mesure' },
      { ar: 'تغليف هدية', fr: 'Emballage cadeau' },
      { ar: 'تنسيق عبر واتساب', fr: 'Échange via WhatsApp' },
    ],
  },
]

export const getProductBySlug = (slug) => products.find((product) => product.slug === slug)

export const getProductById = (id) => products.find((product) => product.id === id)

export const getFeaturedProducts = () => products.filter((product) => product.featured)

export const getProductsByCategory = (categoryId) =>
  categoryId === 'all' ? products : products.filter((product) => product.category === categoryId)
