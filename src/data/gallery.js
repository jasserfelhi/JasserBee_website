/**
 * Galerie photo du rucher et des produits.
 * `span` contrôle la taille de la vignette dans la mosaïque.
 * Les images proviennent des photos réelles du rucher et de l'atelier.
 */
export const gallery = [
  {
    id: 'abeilles',
    image: '/images/real/galerie-ruche.jpg',
    span: 'wide',
    caption: { ar: 'من تفاصيل الخلية', fr: 'Détails de la ruche' },
    alt: {
      ar: 'هيكل خشبي وشبك بين نباتات المنحل',
      fr: 'Structure en bois et grillage parmi la végétation du rucher',
    },
  },
  {
    id: 'cadre-miel',
    image: '/images/real/galerie-inspection.jpg',
    span: 'tall',
    caption: { ar: 'فحص إطار مليء بالعسل', fr: 'Inspection d’un cadre bien rempli' },
    alt: {
      ar: 'يد بقفاز أبيض تفحص شهداً مغطى بالنحل',
      fr: 'Main gantée inspectant un rayon couvert d’abeilles',
    },
  },
  {
    id: 'ruches-1',
    image: '/images/real/galerie-pesee.jpg',
    span: 'normal',
    caption: { ar: 'وزن العسل بعد الاستخراج', fr: 'La pesée après extraction' },
    alt: {
      ar: 'برطمان عسل على ميزان رقمي',
      fr: 'Pot de miel sur une balance numérique',
    },
  },
  {
    id: 'inspection',
    image: '/images/real/galerie-nuage.jpg',
    span: 'normal',
    caption: { ar: 'الحماية أولاً', fr: 'La protection d’abord' },
    alt: {
      ar: 'نحّال بشبكة حماية على الوجه بين الخلايا',
      fr: 'Apiculteur au voile de protection près des ruches',
    },
  },
  {
    id: 'recolte',
    image: '/images/real/galerie-recolte.jpg',
    span: 'normal',
    caption: { ar: 'من الخلية إلى الإطار', fr: 'De la ruche au cadre' },
    alt: {
      ar: 'نحّال يحمل إطاراً قرب خلية خشبية',
      fr: 'Apiculteur tenant un cadre près d’une ruche en bois',
    },
  },
  {
    id: 'shahd',
    image: '/images/real/galerie-cadre.jpg',
    span: 'tall',
    caption: { ar: 'شهد ذهبي', fr: 'Rayon doré' },
    alt: {
      ar: 'إطار شهد ذهبي مغطى بالنحل',
      fr: 'Cadre de rayon doré couvert d’abeilles',
    },
  },
  {
    id: 'apiculteur',
    image: '/images/real/galerie-machine.jpg',
    span: 'normal',
    caption: { ar: 'في ورشة الاستخراج', fr: 'À l’atelier d’extraction' },
    alt: {
      ar: 'Jasser في الورشة قرب آلة الاستخراج',
      fr: 'Jasser à l’atelier, près de la machine d’extraction',
    },
  },
  {
    id: 'ruches-2',
    image: '/images/real/galerie-atelier.jpg',
    span: 'wide',
    caption: { ar: 'Jasser في ورشة العمل', fr: 'Jasser à l’atelier' },
    alt: {
      ar: 'Jasser خلف طاولة عليها دلاء',
      fr: 'Jasser derrière une table avec des seaux',
    },
  },
]
