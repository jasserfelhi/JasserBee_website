/**
 * Catégories de la boutique.
 * Les images se trouvent dans /public/images/products/.
 */
export const categories = [
  {
    id: 'miel',
    title: { ar: 'عسل طبيعي', fr: 'Miel naturel' },
    shortTitle: { ar: 'العسل', fr: 'Le miel' },
    description: {
      ar: 'عسل خام من مراعي تونس، موسم بعد موسم، معبّأ بعناية من الخلية إلى دارك.',
      fr: 'Du miel brut des campagnes tunisiennes, récolte après récolte, conditionné avec soin de la ruche à votre table.',
    },
    image: '/images/products/category-honey.jpg',
    alt: {
      ar: 'برطمان عسل ذهبي مع قطعة شهد',
      fr: 'Pot de miel doré avec un morceau de rayon',
    },
  },
  {
    id: 'ruche',
    title: { ar: 'منتجات المنحل', fr: 'Produits de la ruche' },
    shortTitle: { ar: 'منتجات المنحل', fr: 'La ruche' },
    description: {
      ar: 'كنوز الخلية كما تصنعها النحلة: شهد طبيعي ومنتجات موسمية مختارة بعناية.',
      fr: 'Les trésors de la ruche tels que les abeilles les produisent : rayons naturels et produits de saison choisis avec soin.',
    },
    image: '/images/real/cadre-miel.jpg',
    alt: {
      ar: 'إطار شهد ذهبي مغطى بالنحل',
      fr: 'Cadre de rayon doré couvert d’abeilles',
    },
  },
  {
    id: 'coffrets',
    title: { ar: 'علب وهدايا', fr: 'Coffrets et cadeaux' },
    shortTitle: { ar: 'الهدايا', fr: 'Les coffrets' },
    description: {
      ar: 'تشكيلات أنيقة تهديها لمن تحب، بلمسة تونسية أصيلة.',
      fr: 'Des compositions élégantes à offrir, avec une touche tunisienne authentique.',
    },
    image: '/images/products/category-gift.jpg',
    alt: {
      ar: 'طاولة خشبية عليها عسل وشهد للتقديم',
      fr: 'Table en bois avec miel et rayon à partager',
    },
  },
]
