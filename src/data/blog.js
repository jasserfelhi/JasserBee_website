/**
 * Articles du blog.
 * Chaque bloc de `body` accepte : 'p' | 'h2' | 'quote' | 'list'.
 * Les textes sont bilingues et rendus par <BlogPostPage />.
 */
export const blogCategories = [
  { id: 'abeilles', label: { ar: 'أسرار النحل', fr: 'Secrets des abeilles' } },
  { id: 'monde-du-miel', label: { ar: 'عالم العسل', fr: 'Le monde du miel' } },
  { id: 'journal', label: { ar: 'يوميات نحّال', fr: "Journal d'apiculteur" } },
  { id: 'mythes', label: { ar: 'حقيقة ولا خرافة', fr: 'Vrai ou faux' } },
]

export const posts = [
  {
    id: 'comment-les-abeilles-font-le-miel',
    slug: 'comment-les-abeilles-font-le-miel',
    category: 'abeilles',
    date: '2026-11-12',
    readingTime: 6,
    image: '/images/real/blog-ruche.jpg',
    alt: {
      ar: 'مدخل خلية خشبية بين النباتات',
      fr: 'Entrée d’une ruche en bois parmi la végétation',
    },
    title: {
      ar: 'كيف تصنع النحلة العسل؟ رحلة من الزهرة إلى البرطمان',
      fr: 'Comment les abeilles fabriquent-elles le miel ? De la fleur au pot',
    },
    excerpt: {
      ar: 'ما تشوفه في البرطمان هو نتيجة سلسلة دقيقة: رحيق، إنزيمات، تبخير، وتنظيم مذهل داخل الخلية.',
      fr: "Ce que l'on voit dans un pot est l'aboutissement d'une chaîne minutieuse : nectar, enzymes, évaporation et une organisation remarquable.",
    },
    body: [
      {
        type: 'p',
        text: {
          ar: 'العسل ما يجيش جاهز من الزهرة. النحلة تجمع الرحيق، تحوّله تدريجياً، تخزّنه في الخلية، وبعد وقت يتحوّل إلى عسل ناضج. كل خطوة عندها دور في اللون، العبق والمذاق.',
          fr: "Le miel n'arrive pas tout prêt depuis la fleur. L'abeille butineuse collecte le nectar, le transforme progressivement, le stocke dans la ruche et, après maturation, il devient miel. Chaque étape influence la couleur, le parfum et le goût.",
        },
      },
      {
        type: 'h2',
        text: { ar: 'أولاً: جمع الرحيق', fr: '1. La collecte du nectar' },
      },
      {
        type: 'p',
        text: {
          ar: 'تخرج النحلة الباحثة، تختار الأزهار، وتمتص الرحيق بخرطومها. الرحيق يُخزَّن في حوصلة خاصة، وفي الطريق تبدأ الإنزيمات بتحويل السكروز إلى سكريات أبسط. النحلة لا تخلط الرحيق بالعسل الموجود؛ هي تنقله وتسلّمه لنحلات أخريات داخل الخلية.',
          fr: "L'abeille part en exploration, choisit les fleurs et aspire le nectar avec sa trompe. Le nectar est stocké dans une poche spéciale où des enzymes commencent à transformer le saccharose en sucres plus simples. Elle ne mélange pas ce nectar au miel déjà présent : elle le transporte et le transmet à d'autres abeilles.",
        },
      },
      {
        type: 'h2',
        text: { ar: 'ثانياً: التخزين والتبخير', fr: '2. Stockage et évaporation' },
      },
      {
        type: 'p',
        text: {
          ar: 'داخل الخلية، يمرّ الرحيق من نحلة لنحلة، ثم يُودَع في خلايا شمعية. النحلات ترفرف بأجنحتها لتهوية الخلية وتخفيض نسبة الماء. كي يوصل العسل لقوام مناسب، تُغطّى الخلايا بطبقة شمع رقيقة: هذي هي «التغطية» اللي يعرفها النحّال.',
          fr: "Dans la ruche, le nectar passe d'abeille en abeille puis est déposé dans des alvéoles de cire. Les abeilles battent des ailes pour ventiler la ruche et faire baisser le taux d'humidité. Lorsque le miel atteint la bonne consistance, les alvéoles sont operculées d'une fine couche de cire.",
        },
      },
      {
        type: 'h2',
        text: { ar: 'علاش كل موسم بطعم مختلف؟', fr: 'Pourquoi chaque récolte a-t-elle un goût différent ?' },
      },
      {
        type: 'p',
        text: {
          ar: 'العسل يتأثر بنوع الأزهار المتوفرة، بالتربة، بالطقس وبتوقيت الاستخراج. نفس النحّال، نفس الخلايا، ولكن موسم مختلف يعطي لوناً وعبقاً مختلفاً. هذا التنوع طبيعي، وهو جزء من متعة العسل الحر.',
          fr: "Le miel dépend des fleurs disponibles, du sol, de la météo et du moment de la récolte. Le même apiculteur et les mêmes ruches peuvent donner, d'une saison à l'autre, une couleur et un parfum différents. Cette variabilité est naturelle et fait partie du charme d'un miel brut.",
        },
      },
      {
        type: 'quote',
        text: {
          ar: 'العسل ما هوش منتج صناعي ثابت؛ هو نتيجة موسم، زهرة، وطقس.',
          fr: "Le miel n'est pas un produit industriel standardisé : il est le fruit d'une saison, d'une fleur et d'un climat.",
        },
      },
      {
        type: 'h2',
        text: { ar: 'شنو يعني هذا للمستهلك؟', fr: 'Qu’est-ce que cela signifie pour le consommateur ?' },
      },
      {
        type: 'list',
        items: [
          {
            ar: 'التبلور ظاهرة طبيعية وليست عيباً.',
            fr: 'La cristallisation est un phénomène naturel, pas un défaut.',
          },
          {
            ar: 'اللون والعبق قد يختلفان من دفعة لأخرى.',
            fr: "La couleur et le parfum peuvent varier d'une récolte à l'autre.",
          },
          {
            ar: 'العسل الحر قد يحتوي على آثار طبيعية من حبوب اللقاح أو الشمع.',
            fr: 'Un miel brut peut contenir des traces naturelles de pollen ou de cire.',
          },
          {
            ar: 'المهم هو المصدر وطريقة التعامل مع العسل، مش الشكل الموحّد.',
            fr: "L'essentiel est l'origine et le soin apporté au miel, pas une apparence uniforme.",
          },
        ],
      },
      {
        type: 'p',
        text: {
          ar: 'في JasserBee، نحاول نحكيلك على الموسم والمصدر بدل ما نقدّموا العسل كمنتج ثابت. اسأل على الدفعة اللي عندك، واستمتع باختلافها.',
          fr: "Chez JasserBee, nous préférons raconter la saison et l'origine plutôt que de présenter le miel comme un produit standardisé. Renseignez-vous sur la récolte disponible et savourez ses différences.",
        },
      },
    ],
  },
  {
    id: 'pourquoi-le-miel-se-cristallise',
    slug: 'pourquoi-le-miel-se-cristallise',
    category: 'mythes',
    date: '2026-10-27',
    readingTime: 5,
    image: '/images/blog/mythe.jpg',
    alt: {
      ar: 'عسل يسيل من ملعقة على شهد',
      fr: 'Miel coulant d’une cuillère sur un rayon',
    },
    title: {
      ar: 'عسلك تبلّر؟ هذي علامة طبيعية مش عيب',
      fr: 'Votre miel a cristallisé ? C’est naturel, pas un défaut',
    },
    excerpt: {
      ar: 'التبلور يحصل في أغلب أنواع العسل الحر، وما يعنيش أبداً أنو معلوف بالسكر. التفسير بسيط.',
      fr: "La cristallisation touche la plupart des miels bruts. Elle ne signifie pas qu'ils sont coupés au sucre. Explication simple.",
    },
    body: [
      {
        type: 'p',
        text: {
          ar: 'كي تلقى العسل ولّى حبيبات، أول حاجة تجي في بالك: «شنو صار؟». الحقيقة أن التبلور ظاهرة فيزيائية طبيعية، وتحصل حسب نوع السكر الغالب في العسل ودرجة الحرارة.',
          fr: "Quand le miel se transforme en petits cristaux, la première réaction est souvent : « que s'est-il passé ? ». En réalité, la cristallisation est un phénomène physique naturel, lié aux sucres dominants et à la température.",
        },
      },
      {
        type: 'h2',
        text: { ar: 'علاش يتبلّر العسل؟', fr: 'Pourquoi le miel cristallise-t-il ?' },
      },
      {
        type: 'p',
        text: {
          ar: 'العسل مزيج من سكريات، أساساً الغلوكوز والفركتوز. الغلوكوز يميل للتبلور أكثر من الفركتوز. كي تكون نسبته أعلى، أو كي تنخفض الحرارة، تتكوّن بلورات صغيرة. هذا ما عندو علاقة مباشرة بجودة العسل أو بمصدره.',
          fr: "Le miel est un mélange de sucres, principalement glucose et fructose. Le glucose cristallise plus facilement que le fructose. Lorsqu'il est majoritaire, ou quand la température baisse, de petits cristaux se forment. Cela n'a pas de lien direct avec la qualité ou l'origine du miel.",
        },
      },
      {
        type: 'h2',
        text: { ar: 'التبلور مش دليل على إضافة السكر', fr: "La cristallisation n'est pas une preuve de sucre ajouté" },
      },
      {
        type: 'p',
        text: {
          ar: 'بعض الناس يعتقدو أن العسل المتبلّر «مغشوش». العكس هو اللي يصير في كثير من الحالات: العسل الحر الغني بالغلوكوز يتبلّر أسرع. الشكل وحده ما ينجّمش يأكّد الجودة؛ المهم هو المصدر وطريقة التعامل مع العسل.',
          fr: "Certaines personnes pensent qu'un miel cristallisé est « frelaté ». C'est souvent l'inverse : un miel brut riche en glucose cristallise plus vite. L'aspect seul ne permet pas de juger la qualité ; l'origine et le soin apporté au produit sont déterminants.",
        },
      },
      {
        type: 'h2',
        text: { ar: 'كيفاش نرجّعو سائلاً؟', fr: 'Comment le rendre liquide ?' },
      },
      {
        type: 'p',
        text: {
          ar: 'حمّام ماء دافئ بين 35 و40 درجة مئوية كافٍ عادةً. ضع البرطمان في الماء، حرّك بلطف، وانتظر. تجنّب الحرارة العالية لأنها تؤثر على العبق والإنزيمات الطبيعية. لا حاجة للميكروويف.',
          fr: "Un bain-marie doux, autour de 35 à 40 °C, suffit généralement. Placez le pot dans l'eau, remuez délicatement et patientez. Évitez les températures élevées, qui altèrent le parfum et les enzymes naturelles. Le micro-ondes n'est pas nécessaire.",
        },
      },
      {
        type: 'h2',
        text: { ar: 'نصائح بسيطة للتخزين', fr: 'Quelques gestes pour le stockage' },
      },
      {
        type: 'list',
        items: [
          {
            ar: 'خزّن العسل في مكان جاف بعيداً عن الشمس.',
            fr: "Conservez le miel dans un endroit sec, à l'abri du soleil.",
          },
          {
            ar: 'أغلق البرطمان جيداً بعد كل استعمال.',
            fr: 'Refermez bien le pot après chaque utilisation.',
          },
          {
            ar: 'استعمل ملعقة جافة ونظيفة.',
            fr: 'Utilisez une cuillère propre et sèche.',
          },
          {
            ar: 'لا تحفظه في الثلاجة.',
            fr: 'Ne le placez pas au réfrigérateur.',
          },
        ],
      },
      {
        type: 'p',
        text: {
          ar: 'بعض الناس يحبّو العسل المتبلّر، خاصة على الخبز. ما ثمّاش طريقة واحدة صحيحة: كُل العسل كيف ما تحب، المهم تعرف شنو عندك.',
          fr: "Certaines personnes adorent le miel cristallisé, surtout sur du pain. Il n'y a pas une seule bonne façon de le déguster : l'essentiel est de savoir ce que l'on a dans son pot.",
        },
      },
    ],
  },
  {
    id: 'une-journee-au-rucher',
    slug: 'une-journee-au-rucher',
    category: 'journal',
    date: '2026-10-03',
    readingTime: 7,
    image: '/images/real/blog-inspection.jpg',
    alt: {
      ar: 'يد بقفاز أبيض تفحص إطار شهد',
      fr: 'Main gantée inspectant un cadre de miel',
    },
    title: {
      ar: 'يوم في المنحل: من فحص الخلايا إلى تعبئة البرطمانات',
      fr: 'Une journée au rucher : de l’inspection des ruches à la mise en pot',
    },
    excerpt: {
      ar: 'المنحل ما هوش صورة رومانسية فقط: فحص، نظافة، مراقبة، وقرارات صغيرة كل يوم.',
      fr: "Le rucher n'est pas seulement une image romantique : inspections, propreté, observation et petites décisions quotidiennes.",
    },
    body: [
      {
        type: 'p',
        text: {
          ar: 'وراء كل برطمان عسل ثمّة أيام عمل هادئة ومنظمة. اليوم نحكيلك كيفاش يمرّ يوم عادي في المنحل، بعيداً عن الصور اللي نشوفوها في الإعلانات.',
          fr: "Derrière chaque pot de miel, il y a des journées de travail calmes et méthodiques. Voici, sans mise en scène, comment se déroule une journée ordinaire au rucher.",
        },
      },
      {
        type: 'h2',
        text: { ar: 'قبل ما تشرق الشمس', fr: 'Avant le lever du soleil' },
      },
      {
        type: 'p',
        text: {
          ar: 'البداية تكون بالتحضير: ملابس الحماية، المدخّن، الأدوات النظيفة، ودفتر صغير لتدوين الملاحظات. في الصباح الباكر يكون النحل أهدأ، والحرارة أخف، والفحص أسهل على الجميع.',
          fr: "Tout commence par la préparation : tenue de protection, enfumoir, outils propres et un petit carnet pour noter les observations. Tôt le matin, les abeilles sont plus calmes, la chaleur plus douce et l'inspection plus facile pour tout le monde.",
        },
      },
      {
        type: 'h2',
        text: { ar: 'فحص هادئ', fr: 'Une inspection en douceur' },
      },
      {
        type: 'p',
        text: {
          ar: 'نفتح الخلية بهدوء، نلاحظ نشاط النحل، وجود الملكة، مخزون الغذاء، ونظافة الأقراص. الفحص ما هوش بحث عن مشكلة فقط؛ هو متابعة لحالة العائلة وتطورها. كي نلاحظ إشارة مقلقة، نستشير نحّالاً ذا خبرة قبل أي قرار.',
          fr: "On ouvre la ruche calmement, on observe l'activité, la présence de la reine, les réserves de nourriture et la propreté des cadres. L'inspection ne consiste pas seulement à chercher un problème : c'est un suivi de la colonie et de son évolution. En cas de signe inhabituel, on demande l'avis d'un apiculteur expérimenté avant toute décision.",
        },
      },
      {
        type: 'h2',
        text: { ar: 'بين الفحص والتعبئة', fr: "Entre l'inspection et la mise en pot" },
      },
      {
        type: 'p',
        text: {
          ar: 'بعد الفحص، تنظيف الأدوات وترتيبها. وقت الاستخراج، نعمل في مكان نظيف ونترك العسل يستريح قبل التعبئة. التعبئة تتم على دفعات صغيرة، حتى نحافظ على أثر الموسم في كل برطمان.',
          fr: "Après l'inspection, on nettoie et on range le matériel. Au moment de la récolte, on travaille dans un espace propre et on laisse le miel se reposer avant la mise en pot. Le conditionnement se fait par petites quantités, pour préserver l'empreinte de chaque saison.",
        },
      },
      {
        type: 'h2',
        text: { ar: 'التعلّم ما يوقفش', fr: "L'apprentissage ne s'arrête jamais" },
      },
      {
        type: 'p',
        text: {
          ar: 'كل موسم يعلّمنا حاجة: كيفاش نقراو الطقس، وقتاش نتدخّلو، وكيفاش نحترمو إيقاع الخلية. النحل ما يتسرّعش، وهذا من أهم الدروس.',
          fr: "Chaque saison enseigne quelque chose : lire la météo, savoir quand intervenir et respecter le rythme de la colonie. Les abeilles ne se pressent pas, et c'est l'une des plus belles leçons.",
        },
      },
      {
        type: 'quote',
        text: {
          ar: 'العمل في المنحل يعلّمك الصبر قبل أي شيء آخر.',
          fr: "Le travail au rucher enseigne la patience avant toute autre chose.",
        },
      },
      {
        type: 'p',
        text: {
          ar: 'هذا اليوم البسيط هو أساس JasserBee: خطوات صغيرة، متابعة دقيقة، وعلاقة محترمة مع النحل والطبيعة.',
          fr: "Cette journée simple est le socle de JasserBee : de petits gestes, un suivi attentif et une relation respectueuse avec les abeilles et la nature.",
        },
      },
    ],
  },
  {
    id: 'couleurs-et-aromes-du-miel',
    slug: 'couleurs-et-aromes-du-miel',
    category: 'monde-du-miel',
    date: '2026-09-18',
    readingTime: 5,
    image: '/images/real/blog-cadre.jpg',
    alt: {
      ar: 'إطار شهد ذهبي مغطى بالنحل',
      fr: 'Rayon doré couvert d’abeilles',
    },
    title: {
      ar: 'ألوان العسل وروائحه: علاش كل موسم يختلف؟',
      fr: 'Couleurs et arômes du miel : pourquoi chaque saison diffère ?',
    },
    excerpt: {
      ar: 'من الفاتح الكريمي إلى العنبري الداكن: لون العسل وعبقه يحكيو على الزهرة والتربة والطقس.',
      fr: "Du clair crémeux à l'ambré profond : la couleur et le parfum du miel racontent la fleur, le sol et le climat.",
    },
    body: [
      {
        type: 'p',
        text: {
          ar: 'ما ثمّاش «لون واحد» للعسل. حتى في نفس المنطقة، يمكن تلقى عسلاً فاتحاً جداً وآخر داكناً في نفس الموسم. هذا الاختلاف طبيعي، وهو أول دليل على أن العسل ابن بيئته.',
          fr: "Il n'existe pas une seule couleur de miel. Dans une même région, on peut trouver des miels très clairs et d'autres très foncés au cours de la même saison. Cette variation est naturelle et rappelle que le miel est le reflet de son environnement.",
        },
      },
      {
        type: 'h2',
        text: { ar: 'الزهرة هي البداية', fr: 'La fleur, point de départ' },
      },
      {
        type: 'p',
        text: {
          ar: 'كل نوع زهرة يعطي رحيقاً بتركيبة مختلفة. عسل الإكليل يميل للعشبي، عسل زهر البرتقال ناعم وعطري، وعسل السدر عميق ولونه داكن. النحلة ما تختارش «وصفة»، هي تجمع اللي متوفر في محيطها.',
          fr: "Chaque fleur offre un nectar de composition différente. Le romarin donne un profil herbacé, la fleur d'oranger une note douce et florale, le jujubier un goût profond et une robe sombre. L'abeille ne suit pas une recette : elle butine ce que son environnement lui offre.",
        },
      },
      {
        type: 'h2',
        text: { ar: 'التربة والطقس', fr: 'Le sol et le climat' },
      },
      {
        type: 'p',
        text: {
          ar: 'نفس نوع الزهرة ما يعطيش نفس النتيجة في كل مكان. التربة، الارتفاع، الأمطار ودرجات الحرارة كلها عوامل تترك أثرها في الرحيق، وبالتالي في العسل.',
          fr: "Une même fleur ne produit pas le même résultat partout. Le sol, l'altitude, la pluie et les températures laissent leur empreinte sur le nectar, et donc sur le miel.",
        },
      },
      {
        type: 'h2',
        text: { ar: 'اللون ما هوش مقياس للجودة', fr: "La couleur n'est pas un classement de qualité" },
      },
      {
        type: 'p',
        text: {
          ar: 'العسل الفاتح ما هوش «أفضل» من الداكن، والعكس صحيح. كل واحد عندو استعمالو: الفاتح مناسب للتحلية الخفيفة والحلويات، والداكن يعطي عمقاً للشاي والأطباق القوية.',
          fr: "Un miel clair n'est pas « meilleur » qu'un miel foncé, ni l'inverse. Chacun a ses usages : les miels clairs pour sucrer délicatement ou accompagner les desserts, les plus foncés pour le thé et les plats de caractère.",
        },
      },
      {
        type: 'list',
        items: [
          {
            ar: 'جرّب العسل على الخبز وحده قبل ما تحكم على طعمه.',
            fr: "Goûtez le miel sur du pain nature avant de juger son goût.",
          },
          {
            ar: 'لاحظ العبق: هل يذكّرك بزهرة معينة؟',
            fr: 'Observez le parfum : vous rappelle-t-il une fleur précise ?',
          },
          {
            ar: 'اختار حسب استعمالك، مش حسب لون البرطمان.',
            fr: "Choisissez selon votre usage, pas selon la couleur du pot.",
          },
        ],
      },
      {
        type: 'p',
        text: {
          ar: 'في النهاية، أجمل ما في العسل هو تنوّعه. كل دفعة تحكي قصة مكان وزمان، وهذي القصة تستحق التذوّق ببطء.',
          fr: "Au fond, la plus belle qualité du miel est sa diversité. Chaque récolte raconte un lieu et un moment, une histoire qui mérite d'être savourée lentement.",
        },
      },
    ],
  },
  {
    id: 'de-l-informatique-a-l-apiculture',
    slug: 'de-l-informatique-a-l-apiculture',
    category: 'journal',
    date: '2026-08-24',
    readingTime: 4,
    image: '/images/real/blog-atelier.jpg',
    alt: {
      ar: 'Jasser في ورشة العمل بين دلاء العسل',
      fr: 'Jasser à l’atelier, près des seaux',
    },
    title: {
      ar: 'من الإعلامية إلى النحل: كيف بدأت حكاية JasserBee',
      fr: "De l'informatique aux abeilles : la naissance de JasserBee",
    },
    excerpt: {
      ar: 'ما كنتش نحّالاً من الصغر. بدأت بالفضول، وبعدها ولّى الموضوع مسؤولية.',
      fr: "Je n'étais pas apiculteur depuis l'enfance. Tout a commencé par la curiosité, puis est devenu une responsabilité.",
    },
    body: [
      {
        type: 'p',
        text: {
          ar: 'أنا Jasser، طالب هندسة إعلامية. أغلب وقتي بين الكود والدراسة، ولكن ثمّة عالم آخر شدّني: النحل. البداية كانت بسيطة، بفضول تجاه حشرة صغيرة تنظّم عملاً كبيراً.',
          fr: "Je m'appelle Jasser, étudiant ingénieur en informatique. Je passe l'essentiel de mon temps entre le code et les études, mais un autre univers m'a attiré : celui des abeilles. Le début a été simple, guidé par la curiosité pour un insecte minuscule capable d'un travail immense.",
        },
      },
      {
        type: 'h2',
        text: { ar: 'الفضول الأول', fr: 'La première curiosité' },
      },
      {
        type: 'p',
        text: {
          ar: 'أول مرة شفت خلية عن قرب، ما فهمتش كيفاش كل هذا التنظيم ممكن. من غادي بدأت نقرا، نسأل، ونحضر مع نحّالين. التعلّم ما كانش نظرياً فقط؛ كان باليدين وبالملاحظة.',
          fr: "La première fois que j'ai vu une ruche de près, je n'ai pas compris comment une telle organisation était possible. J'ai commencé à lire, à poser des questions et à accompagner des apiculteurs. L'apprentissage n'était pas seulement théorique : il passait par les mains et l'observation.",
        },
      },
      {
        type: 'h2',
        text: { ar: 'التعلّم من أهل التجربة', fr: "Apprendre auprès de ceux qui pratiquent" },
      },
      {
        type: 'p',
        text: {
          ar: 'في تونس، ثمّة نحّالون عندهم سنين من الخبرة. الجلوس معاهم والتعلّم منهم كان أهم من أي كتاب. كل واحد عندو طريقة، وكل منطقة عندها إيقاعها. الاحترام يبدأ من الإنصات.',
          fr: "En Tunisie, de nombreux apiculteurs possèdent des années d'expérience. Passer du temps avec eux et apprendre à leurs côtés a compté davantage que n'importe quel livre. Chacun a sa méthode, chaque région son rythme. Le respect commence par l'écoute.",
        },
      },
      {
        type: 'h2',
        text: { ar: 'الخطوة الأولى', fr: 'Le premier pas' },
      },
      {
        type: 'p',
        text: {
          ar: 'بعد فترة من المرافقة، بدأت مشروعي الصغير. ما كانش كبيراً، ولكن كان حقيقياً: خلايا، أدوات، وموسم يعلّمني كل يوم. الأخطاء كانت جزء من الطريق، والتصحيح كان أهم من السرعة.',
          fr: "Après une période d'accompagnement, j'ai lancé mon petit projet. Il n'était pas immense, mais il était réel : des ruches, du matériel et une saison qui m'apprenait chaque jour. Les erreurs faisaient partie du chemin, et corriger comptait plus que se presser.",
        },
      },
      {
        type: 'quote',
        text: {
          ar: 'ما بدا كهواية صار مسؤولية: كل برطمان لازم يوصّل نفس الاحترام للنحلة وللحريف.',
          fr: "Ce qui a commencé comme un loisir est devenu une responsabilité : chaque pot doit transmettre le même respect à l'abeille et au client.",
        },
      },
      {
        type: 'h2',
        text: { ar: 'وين وصلنا اليوم؟', fr: "Où en sommes-nous aujourd'hui ?" },
      },
      {
        type: 'p',
        text: {
          ar: 'JasserBee هو الاسم اللي اخترته لهذا المشروع: من الإعلامية، من التنظيم والتفاصيل، إلى عالم النحل. الرحلة مازالت في بدايتها، وأنا نتعلّم كل موسم. الهدف بسيط: عسل تونسي طبيعي، وعلاقة مباشرة وصادقة مع الناس.',
          fr: "JasserBee est le nom que j'ai choisi pour ce projet : de l'informatique, de la rigueur et du détail, vers le monde des abeilles. Le voyage ne fait que commencer et j'apprends à chaque saison. L'objectif est simple : un miel tunisien naturel et une relation directe et sincère avec les gens.",
        },
      },
    ],
  },
  {
    id: 'choisir-un-miel-naturel',
    slug: 'choisir-un-miel-naturel',
    category: 'mythes',
    date: '2026-07-30',
    readingTime: 6,
    image: '/images/real/blog-pots.jpg',
    alt: {
      ar: 'Jasser أمام طاولة العمل في الورشة',
      fr: 'Jasser devant son plan de travail à l’atelier',
    },
    title: {
      ar: 'كيفاش تختار عسلاً طبيعياً؟ 4 أسئلة قبل ما تشري',
      fr: 'Comment choisir un miel naturel ? 4 questions avant d’acheter',
    },
    excerpt: {
      ar: 'ما ثمّاش وصفة سحرية، أما ثمّة أسئلة بسيطة يعاونوك تفهم شنو تشري.',
      fr: "Il n'existe pas de recette magique, mais quelques questions simples aident à savoir ce que l'on achète.",
    },
    body: [
      {
        type: 'p',
        text: {
          ar: 'السوق مليء بالبرطمانات، والكلمات الكبيرة. بدل ما تحكم بالشكل أو بالسعر، اسأل أسئلة بسيطة على المصدر والموسم. هذي أربعة أسئلة تعاونك تختار بوعي.',
          fr: "Le marché regorge de pots et de grands mots. Plutôt que de juger sur l'apparence ou le prix, posez quelques questions simples sur l'origine et la saison. Voici quatre pistes pour choisir en connaissance de cause.",
        },
      },
      {
        type: 'h2',
        text: { ar: '1. من وين جاء العسل؟', fr: "1. D'où vient le miel ?" },
      },
      {
        type: 'p',
        text: {
          ar: 'اسأل على المنطقة والمنحل. منتج يعرف مصدره ينجّم يحكيلك على الأزهار المحيطة وعلى الموسم. الشفافية في الجواب أفضل من أي شعار.',
          fr: "Demandez la région et le rucher. Un producteur qui connaît son miel peut parler des fleurs alentour et de la saison. La transparence de la réponse vaut mieux que n'importe quel slogan.",
        },
      },
      {
        type: 'h2',
        text: { ar: '2. وقتاش تعمّل العسل؟', fr: '2. Quand le miel a-t-il été récolté ?' },
      },
      {
        type: 'p',
        text: {
          ar: 'لكل عسل موسم. عسل زهر البرتقال ما يتعمّلش في ديسمبر، وعسل الإكليل مرتبط بفترة إزهاره. سؤال الموسم يعاونك تفهم علاش الطعم واللون ممكن يختلفو.',
          fr: "Chaque miel a sa saison. Un miel de fleur d'oranger ne se récolte pas en décembre, et le romarin dépend de sa floraison. Demander la saison aide à comprendre pourquoi le goût et la couleur peuvent varier.",
        },
      },
      {
        type: 'h2',
        text: { ar: '3. علاش القوام هكا؟', fr: '3. Pourquoi cette texture ?' },
      },
      {
        type: 'p',
        text: {
          ar: 'العسل السائل والتبلّر كلاهما طبيعي. إذا كان العسل متبلّراً، ما تستغربش: هذا غالباً دليل على غلوكوز طبيعي. إذا كان سائلاً جداً في كل الظروف، اسأل على طريقة التخزين والمعالجة.',
          fr: "Un miel liquide ou cristallisé est naturel dans les deux cas. Un miel cristallisé n'est pas une anomalie : c'est souvent le signe d'une teneur naturelle en glucose. S'il reste parfaitement liquide en toutes circonstances, renseignez-vous sur la conservation et les traitements.",
        },
      },
      {
        type: 'h2',
        text: { ar: '4. شنو مكتوب على البرطمان؟', fr: "4. Que dit l'étiquette ?" },
      },
      {
        type: 'p',
        text: {
          ar: 'اقرا المكونات والمصدر وتاريخ التعبئة إن وجد. ما تنجّمش تطلب ضمانات غير موجودة، ولكن من حقك تفهم شنو تشري. إذا كانت معلومة ناقصة، اسأل صاحب المنتج مباشرة.',
          fr: "Lisez les ingrédients, l'origine et, lorsqu'elle est indiquée, la date de conditionnement. On ne peut pas exiger des garanties qui n'existent pas, mais il est légitime de comprendre ce que l'on achète. Si une information manque, posez la question au producteur.",
        },
      },
      {
        type: 'quote',
        text: {
          ar: 'أحسن عسل هو اللي تعرف مصدره، وتحبّ طعمه، وتثق في اللي باعك.',
          fr: "Le meilleur miel est celui dont vous connaissez l'origine, dont vous aimez le goût, et dont le producteur vous inspire confiance.",
        },
      },
      {
        type: 'p',
        text: {
          ar: 'في JasserBee، نفضّل نجوب على أسئلتك بدل ما نعطيك وعوداً كبيرة. اسأل على الموسم، المصدر، وطريقة التخزين، ونحاول نجوبك بصدق.',
          fr: "Chez JasserBee, nous préférons répondre à vos questions plutôt que de faire de grandes promesses. Demandez la saison, l'origine et la conservation : nous répondrons avec sincérité.",
        },
      },
    ],
  },
]

export const getPostBySlug = (slug) => posts.find((post) => post.slug === slug)

export const getBlogCategory = (id) => blogCategories.find((category) => category.id === id)

export const getRelatedPosts = (post, limit = 3) =>
  posts.filter((item) => item.id !== post.id).sort((a, b) => (a.category === post.category ? -1 : 1)).slice(0, limit)
