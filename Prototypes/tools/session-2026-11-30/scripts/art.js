  const SAMPLES = [
    {
      id: 'cart',
      name: 'Night Cart',
      native: '夜市小吃车',
      meta: 'Chinese · street cart',
      photo: 'assets/sample-night-cart.jpg',
      photoAlt: 'red night-market cart sign with Chinese dish names in yellow',
      langLabel: '中文',
      sections: [
        { id: 'griddle', label: 'From the griddle', short: 'Griddle' },
        { id: 'ricenoodles', label: 'Rice noodles', short: 'Soups' },
        { id: 'sides', label: 'Street sides', short: 'Sides' }
      ],
      dishes: [
        {
          id: 'chaoximian', section: 'griddle',
          native: '炒细面', roman: 'chǎo xìmiàn', en: 'Fried thin noodles',
          price: '10–12', heat: 'Mild', tags: ['Vegetarian'],
          taste: 'smoky · soy · cabbage',
          ingredients: 'Thin wheat noodles, cabbage, bean sprouts, spring onion, soy',
          desc: 'Thin wheat noodles tossed on a flat-top with cabbage and bean sprouts. The everyday order at the cart.',
          origin: "A Shaanxi street-noodle style; 'chao' means stir-fried, and the noodles are cooked to order on a wide griddle.",
          pairings: ['chaolataio', 'chaomashi'],
          allergens: 'Wheat, soy.'
        },
        {
          id: 'chaolataio', section: 'griddle',
          native: '炒拉条', roman: 'chǎo lātiáo', en: 'Fried hand-pulled noodles',
          price: '10–12', heat: 'Medium', tags: [],
          taste: 'chewy · tomato · chilli',
          ingredients: 'Hand-pulled wheat noodles, tomato, onion, chilli, soy',
          desc: 'Thick, chewy hand-pulled noodles with tomato, onion and chilli. Heartier than the thin version.',
          origin: 'Latiáo are pulled by hand in Shaanxi; the fried version is a late-night cart staple.',
          pairings: ['chaoximian', 'chaobing'],
          allergens: 'Wheat, soy.'
        },
        {
          id: 'chaobing', section: 'griddle',
          native: '炒饼', roman: 'chǎo bǐng', en: 'Fried shredded pancake',
          price: '10–12', heat: 'Mild', tags: [],
          taste: 'crisp edges · egg · cabbage',
          ingredients: 'Wheat flatbread, cabbage, egg, spring onion, soy',
          desc: 'Shredded flatbread fried with cabbage and egg until the edges crisp. Chewy, savoury and filling.',
          origin: 'A way to use up day-old bing; common across northern China.',
          pairings: ['suancai', 'chaomifan'],
          allergens: 'Wheat, egg, soy.'
        },
        {
          id: 'chaohefen', section: 'griddle',
          native: '炒河粉', roman: 'chǎo héfěn', en: 'Fried rice noodles',
          price: '10–12', heat: 'Mild', tags: [],
          taste: 'smoky · soft · spring onion',
          ingredients: 'Wide rice noodles, bean sprouts, spring onion, soy',
          desc: 'Wide rice noodles fried fast with bean sprouts and spring onion, until the edges pick up a little smoke.',
          origin: "Cantonese 'ho fun' meets the northern street cart; high heat keeps the noodles from breaking.",
          pairings: ['chaomifen', 'chaomashi'],
          allergens: 'Soy.'
        },
        {
          id: 'chaomifen', section: 'griddle',
          native: '炒米粉', roman: 'chǎo mǐfěn', en: 'Fried rice vermicelli',
          price: '10–12', heat: 'Mild', tags: [],
          taste: 'fine · light · chilli',
          ingredients: 'Rice vermicelli, cabbage, carrot, chilli, soy',
          desc: 'Fine rice noodles with cabbage and a little chilli. Lighter than the wheat noodles.',
          origin: 'A southern Chinese staple that travelled north with migrant cooks.',
          pairings: ['chaohefen', 'chaomifan'],
          allergens: 'Soy.'
        },
        {
          id: 'chaomashi', section: 'griddle',
          native: '炒麻食', roman: 'chǎo máshí', en: 'Fried cat-ear pasta',
          price: '10–12', heat: 'Medium', tags: ['Vegetarian'],
          taste: 'chewy · tomato · chilli',
          ingredients: 'Wheat flour, tomato, onion, cabbage, chilli',
          desc: 'Small, thumb-rolled pasta shells fried with tomato and vegetables. Chewy pockets that hold the sauce.',
          origin: "Mashi is a Shaanxi shape; the name means 'cat ears'.",
          pairings: ['potato', 'chaoximian'],
          allergens: 'Wheat.'
        },
        {
          id: 'chaomifan', section: 'griddle',
          native: '炒米饭', roman: 'chǎo mǐfàn', en: 'Fried rice',
          price: '10–12', heat: 'Mild', tags: ['Vegetarian'],
          taste: 'egg · spring onion · soy',
          ingredients: 'Rice, egg, spring onion, soy',
          desc: 'Egg fried rice with spring onion and soy. The safe order for anyone at the table.',
          origin: 'A cart standard across China; cooked on the same griddle as the noodles.',
          pairings: ['chaobing', 'chaolataio'],
          allergens: 'Egg, soy.'
        },
        {
          id: 'mala', section: 'ricenoodles',
          native: '麻辣米线', roman: 'málà mǐxiàn', en: 'Mala rice noodles',
          price: '10–12', heat: 'Hot', tags: [],
          taste: 'numbing · chilli · broth',
          ingredients: 'Rice noodles, chilli oil, Sichuan pepper, tofu skin, greens',
          desc: "Rice noodles in a numbing chilli broth with tofu skin and greens. Ask for less chilli if you're unsure.",
          origin: "Mala ('numbing-hot') is a Sichuan flavour profile; the cart version is built for speed.",
          pairings: ['sanxian', 'chaomifan'],
          allergens: 'Soy.'
        },
        {
          id: 'suancai', section: 'ricenoodles',
          native: '酸菜米线', roman: 'suāncài mǐxiàn', en: 'Pickled-cabbage rice noodles',
          price: '10–12', heat: 'Mild', tags: [],
          taste: 'sour · savoury · light',
          ingredients: 'Rice noodles, pickled cabbage, tomato, spring onion',
          desc: 'Rice noodles in a sour, savoury broth with pickled cabbage. Tangy rather than spicy.',
          origin: 'Pickled cabbage is a northern winter staple; the broth stays light.',
          pairings: ['chaobing', 'chaolataio'],
          allergens: 'Soy.'
        },
        {
          id: 'sanxian', section: 'ricenoodles',
          native: '三鲜米线', roman: 'sānxiān mǐxiàn', en: 'Three-delicacy rice noodles',
          price: '10–12', heat: 'Mild', tags: [],
          taste: 'mild · egg · greens',
          ingredients: 'Rice noodles, egg, tofu, greens, light broth',
          desc: "A mild broth with three 'delicacies' — usually egg, tofu and greens. The gentlest bowl on the cart.",
          origin: "'Sanxian' (three fresh things) is a common name for mild, savoury dishes across China.",
          pairings: ['mala', 'chaomifan'],
          allergens: 'Egg, soy.'
        },
        {
          id: 'potato', section: 'sides',
          native: '洋芋擦擦', roman: 'yángyù cācā', en: 'Grated potato with chilli',
          price: '10–12', heat: 'Medium', tags: ['Vegetarian'],
          taste: 'soft · chilli · spring onion',
          ingredients: 'Potato, wheat flour, chilli, spring onion',
          desc: 'Grated potato steamed with flour, then stir-fried with chilli and spring onion. Soft, savoury and filling.',
          origin: "A Shaanxi home dish; 'cācā' describes the grated texture.",
          pairings: ['chaomashi', 'chaobing'],
          allergens: 'Wheat.'
        }
      ]
    },
    {
      id: 'tokyo',
      name: 'Nippon Saisei Sakaba',
      native: '日本再生酒場',
      meta: 'Tokyo · grilled offal',
      photo: 'assets/sample-tokyo-menu.jpg',
      photoAlt: 'handwritten izakaya menu clipped to a leather board',
      langLabel: '日本語',
      sections: [
        { id: 'head', label: 'Head & throat', short: 'Head' },
        { id: 'offal', label: 'Offal', short: 'Offal' },
        { id: 'rare', label: 'Rare cuts', short: 'Rare' },
        { id: 'cuts', label: 'Cuts & set', short: 'Cuts' }
      ],
      dishes: [
        {
          id: 'tongue', section: 'head',
          native: 'タン', roman: 'tan', en: 'Beef tongue',
          price: '140', tags: ['Salt', 'Grilled'],
          taste: 'springy · beefy · salted',
          ingredients: 'Beef tongue, salt, lemon',
          desc: 'Thin slices of tongue, salted and grilled over charcoal. Springy and rich, with a clean beef flavour — the mildest cut on the board.',
          origin: 'A yakiniku and yakitori staple; the tongue is sliced thin so it cooks in seconds over binchōtan.',
          pairings: ['heart', 'shoulder'],
          allergens: 'None of the common allergens.'
        },
        {
          id: 'heart', section: 'head',
          native: 'ハツ', roman: 'hatsu', en: 'Chicken heart',
          price: '220', tags: ['Salt', 'Skewer'],
          taste: 'dense · iron-rich · chewy',
          ingredients: 'Chicken heart, salt',
          desc: 'Dense, lean and slightly chewy, with an iron-rich flavour. Skewered and finished with salt.',
          origin: 'Hatsu is a classic horumon skewer, sold next to liver and gizzard in yakitori bars.',
          pairings: ['tongue', 'liver'],
          allergens: 'None of the common allergens.'
        },
        {
          id: 'liver', section: 'head',
          native: 'レバー', roman: 'rebā', en: 'Chicken liver',
          price: '220', tags: ['Tare', 'Skewer'],
          taste: 'creamy · mineral · soft',
          ingredients: 'Chicken liver, tare sauce',
          desc: 'Soft and creamy with a strong mineral taste. Cooked fast so the centre stays pink.',
          origin: "'Rebā' comes from the English 'liver'; it is one of the oldest yakitori skewers.",
          pairings: ['heart', 'gullet'],
          allergens: 'Soy, wheat (tare).'
        },
        {
          id: 'gullet', section: 'head',
          native: 'のど', roman: 'nodo', en: 'Chicken gullet',
          price: '220', tags: ['Salt', 'Crunchy'],
          taste: 'crunchy · mild · savoury',
          ingredients: 'Chicken gullet, salt',
          desc: 'The muscular food pipe, sliced and grilled. Crunchy, mild and savoury.',
          origin: "Called 'nodo' (throat) on horumon menus; the texture is closer to squid than meat.",
          pairings: ['trachea', 'heart'],
          allergens: 'None of the common allergens.'
        },
        {
          id: 'trachea', section: 'head',
          native: '気管', roman: 'kikan', en: 'Chicken trachea',
          price: '220', tags: ['Salt', 'Crunchy'],
          taste: 'snappy · lean · clean',
          ingredients: 'Chicken trachea, salt, lemon',
          desc: 'Cartilage rings with a crisp, snappy bite. Almost no fat — squeeze lemon over it.',
          origin: "Often called 'yagen' in yakitori shops; the rings are skewered whole.",
          pairings: ['gullet', 'tongue'],
          allergens: 'None of the common allergens.'
        },
        {
          id: 'temple', section: 'head',
          native: 'こめかみ', roman: 'komekami', en: 'Temple',
          price: '220', tags: ['Salt', 'Rare cut'],
          taste: 'tender · rich · fine grain',
          ingredients: 'Beef temple, salt',
          desc: 'A small, tender cut from the side of the head. Richer and softer than cheek, with a fine grain.',
          origin: 'The temple is a tiny cut; only a few skewers come from each head.',
          pairings: ['tongue', 'brain'],
          allergens: 'None of the common allergens.'
        },
        {
          id: 'spleen', section: 'offal',
          native: '脾臓', roman: 'hizō', en: 'Pork spleen',
          price: '220', tags: ['Tare', 'Rare cut'],
          taste: 'dark · soft · irony',
          ingredients: 'Pork spleen, tare sauce',
          desc: 'Dark, soft and iron-rich. An acquired taste — order it if you like liver.',
          origin: 'A rare horumon cut; the spleen is usually simmered first, then grilled.',
          pairings: ['liver', 'heart'],
          allergens: 'Soy, wheat (tare).'
        },
        {
          id: 'largeintestine', section: 'offal',
          native: '大腸', roman: 'daichō', en: 'Large intestine',
          price: '220', tags: ['Salt', 'Rich'],
          taste: 'crisp fat · chewy · rich',
          ingredients: 'Pork large intestine, salt',
          desc: 'Cleaned and grilled until the fat crisps. Rich, chewy and one of the most popular cuts.',
          origin: "The fatty 'shiro' cut in Osaka horumon; the intestine is cleaned for hours before it reaches the grill.",
          pairings: ['smallintestine', 'bacon'],
          allergens: 'Pork.'
        },
        {
          id: 'rectum', section: 'offal',
          native: '直腸', roman: 'chokuchō', en: 'Rectum',
          price: '220', tags: ['Salt', 'Chewy'],
          taste: 'springy · mild · clean',
          ingredients: 'Pork rectum, salt',
          desc: 'A clean, springy cut with a mild flavour, despite the name. Usually sliced thin and salted.',
          origin: "Known as 'shibire' or 'chō' in some horumon shops; cleaned thoroughly before grilling.",
          pairings: ['largeintestine', 'smallintestine'],
          allergens: 'Pork.'
        },
        {
          id: 'honeycomb', section: 'offal',
          native: 'ハチノス', roman: 'hachinosu', en: 'Honeycomb tripe',
          price: '220', tags: ['Miso', 'Chewy'],
          taste: 'chewy · deep · savoury',
          ingredients: 'Beef honeycomb tripe, miso',
          desc: 'The honeycomb-textured stomach, boiled then grilled. Chewy, with deep savoury folds.',
          origin: 'Named for the hexagonal pattern of the stomach lining; a classic in miso-nikomi.',
          pairings: ['smallintestine', 'bacon'],
          allergens: 'Soy (miso).'
        },
        {
          id: 'booktripe', section: 'offal',
          native: 'センマイ', roman: 'senmai', en: 'Book tripe',
          price: '220', tags: ['Salt', 'Crunchy'],
          taste: 'crunchy · layered · clean',
          ingredients: 'Beef book tripe, salt',
          desc: "The 'book' stomach, with thin, leaf-like layers. Crunchy and quick to cook.",
          origin: "Called 'senmai' in Japanese; the layers are separated and blanched before grilling.",
          pairings: ['honeycomb', 'largeintestine'],
          allergens: 'None of the common allergens.'
        },
        {
          id: 'smallintestine', section: 'offal',
          native: '小腸', roman: 'shōchō', en: 'Small intestine',
          price: '320', tags: ['Salt', 'Rich'],
          taste: 'soft fat · sweet · blistered',
          ingredients: 'Pork small intestine, salt',
          desc: 'Softer and fattier than the large intestine, with a sweeter flavour. Grilled until blistered.',
          origin: "Called 'maruchō' in some regions; the fat renders quickly over charcoal.",
          pairings: ['largeintestine', 'shoulder'],
          allergens: 'Pork.'
        },
        {
          id: 'brain', section: 'offal',
          native: '脳', roman: 'nō', en: 'Pork brain',
          price: '525', tags: ['Butter', 'Rare cut'],
          taste: 'creamy · soft · rich',
          ingredients: 'Pork brain, butter, foil',
          desc: 'Soft, custard-like texture with a rich, creamy flavour. Usually grilled in foil with butter.',
          origin: 'A cut for the adventurous; the brain is parboiled before it hits the grill.',
          pairings: ['tongue', 'liver'],
          allergens: 'Dairy (butter).'
        },
        {
          id: 'organ', section: 'offal',
          native: 'ホルモン', roman: 'horumon', en: 'Mixed organ',
          price: '220', tags: ['Tare', 'Mixed'],
          taste: 'varies · savoury · chewy',
          ingredients: "A mix from today's organ tray, tare sauce",
          desc: "A mixed cut from the organ tray; the texture changes piece to piece. Ask the chef what's in today's mix.",
          origin: "Horumon means 'discarded things' in the Kansai dialect — the offal that became a grill staple.",
          pairings: ['heart', 'liver'],
          allergens: 'Soy, wheat (tare).'
        },
        {
          id: 'livercaul', section: 'offal',
          native: 'レバー巻き', roman: 'rebā-maki', en: 'Liver rolled with caul',
          price: '220', tags: ['Grilled', 'Rich'],
          taste: 'rich · soft · charred',
          ingredients: 'Chicken liver, caul fat, salt',
          desc: 'Liver wrapped in lacy caul fat, then grilled. The fat bastes the liver as it cooks.',
          origin: 'Caul fat is the lacy membrane around the intestines; it is used to baste lean cuts.',
          pairings: ['liver', 'bacon'],
          allergens: 'None of the common allergens.'
        },
        {
          id: 'penis', section: 'rare',
          native: '陰茎', roman: 'inkei', en: 'Penis',
          price: '220', tags: ['Salt', 'Collagen'],
          taste: 'gelatinous · mild · firm',
          ingredients: 'Beef penis, salt',
          desc: 'A collagen-rich cut, sliced and grilled. Gelatinous and mild; mostly about texture.',
          origin: 'A collagen cut eaten for texture; it appears on adventurous horumon menus.',
          pairings: ['testicles', 'uterus'],
          allergens: 'None of the common allergens.'
        },
        {
          id: 'testicles', section: 'rare',
          native: '睾丸', roman: 'kōgan', en: 'Testicles',
          price: '220', tags: ['Salt', 'Creamy'],
          taste: 'creamy · soft · rich',
          ingredients: 'Beef testicles, salt',
          desc: 'Creamy inside with a thin membrane. Poached or grilled; a rich, soft texture.',
          origin: 'A rare cut served for its creamy texture, not its flavour.',
          pairings: ['penis', 'brain'],
          allergens: 'None of the common allergens.'
        },
        {
          id: 'birthcanal', section: 'rare',
          native: '産道', roman: 'sandō', en: 'Birth canal',
          price: '220', tags: ['Salt', 'Rare cut'],
          taste: 'chewy · mild · clean',
          ingredients: 'Beef birth canal, salt',
          desc: 'A rare, chewy cut with a mild flavour. Sliced thin and salted.',
          origin: 'A rare cut, usually sold out early; it needs long cleaning before grilling.',
          pairings: ['uterus', 'choiceuterus'],
          allergens: 'None of the common allergens.'
        },
        {
          id: 'uterus', section: 'rare',
          native: '子宮', roman: 'shikyū', en: 'Uterus',
          price: '220', tags: ['Salt', 'Springy'],
          taste: 'dense · springy · clean',
          ingredients: 'Beef uterus, salt',
          desc: 'Dense and springy, with a clean taste. Grilled and sliced; popular for its bite.',
          origin: 'A traditional horumon cut; the texture is prized more than the flavour.',
          pairings: ['choiceuterus', 'birthcanal'],
          allergens: 'None of the common allergens.'
        },
        {
          id: 'choiceuterus', section: 'rare',
          native: '特上子宮', roman: 'tokujō shikyū', en: 'Choice uterus',
          price: '220', tags: ['Salt', 'Premium'],
          taste: 'softer · richer · springy',
          ingredients: 'Premium beef uterus, salt',
          desc: 'The premium cut of uterus — softer and richer than the standard one. Grilled and salted.',
          origin: 'The premium grade is taken from younger animals, giving a softer bite.',
          pairings: ['uterus', 'birthcanal'],
          allergens: 'None of the common allergens.'
        },
        {
          id: 'neck', section: 'cuts',
          native: '首', roman: 'kubi', en: 'Chicken neck',
          price: '320', tags: ['Salt', 'Skewer'],
          taste: 'dark meat · juicy · chewy',
          ingredients: 'Chicken neck meat, salt',
          desc: 'Dark, juicy meat sliced off the neck bone. Full of flavour and slightly chewy.',
          origin: "Known as 'seseri' in yakitori; each skewer takes meat from several necks.",
          pairings: ['shoulder', 'bacon'],
          allergens: 'None of the common allergens.'
        },
        {
          id: 'shoulder', section: 'cuts',
          native: '肩肉', roman: 'kata-niku', en: 'Shoulder meat',
          price: '320', tags: ['Salt', 'Grilled'],
          taste: 'lean · beefy · tender',
          ingredients: 'Beef shoulder, salt, lemon',
          desc: 'Lean, tender and beefy. A simple grill — good with salt and a squeeze of lemon.',
          origin: "A butcher's cut that also appears on yakiniku boards; here it is grilled over binchōtan.",
          pairings: ['tongue', 'neck'],
          allergens: 'None of the common allergens.'
        },
        {
          id: 'bacon', section: 'cuts',
          native: 'ベーコン', roman: 'bēkon', en: 'Bacon',
          price: '320', tags: ['Grilled', 'Smoked'],
          taste: 'smoky · salty · crisp',
          ingredients: 'Cured pork belly',
          desc: 'Cured pork belly grilled until the edges crisp. Salty, smoky and rich.',
          origin: 'A modern addition to the offal board — the one cut that needs no explanation.',
          pairings: ['neck', 'shoulder'],
          allergens: 'Pork.'
        },
        {
          id: 'breast', section: 'cuts',
          native: '胸肉', roman: 'muneniku', en: 'Chicken breast',
          price: '220', tags: ['Salt', 'Lean'],
          taste: 'lean · mild · clean',
          ingredients: 'Chicken breast, salt',
          desc: 'Lean chicken breast, grilled with salt. The safest order for a first-timer.',
          origin: 'Chicken breast is the mildest skewer on any yakitori menu.',
          pairings: ['neck', 'shoulder'],
          allergens: 'None of the common allergens.'
        },
        {
          id: 'set', section: 'cuts',
          native: 'おまかせ5種', roman: 'omakase go-shu', en: "Chef's 5-piece set",
          price: '900', tags: ["Chef's choice", '5 pieces'],
          taste: 'changes daily · five cuts',
          ingredients: 'Five cuts chosen by the chef',
          desc: "The chef picks five cuts from today's tray. The easiest way to try the whole board.",
          origin: "Omakase means 'leave it to the chef'; the selection changes with what the butcher delivers.",
          pairings: ['tongue', 'bacon'],
          allergens: 'Depends on the cuts — ask the chef.'
        }
      ]
    }
  ];
  const slab = c => `<rect x="-7" y="-12" width="14" height="24" rx="4" fill="${c}"/>`;
  const PIECE = {
    slab,
    blob: c => `<path d="M-6-9C-3-14 6-12 7-6S8 9 2 11-9 8-7 1-8-6-6-9Z" fill="${c}"/>`,
    ball: c => `<circle r="9" fill="${c}"/>`,
    ring: c => `<ellipse rx="6.5" ry="11" fill="${c}"/><ellipse rx="2.5" ry="5" fill="#000" opacity=".28"/>`,
    curl: c => `<path d="M-4-11q9 3 0 7.5t0 7.5 0 7.5" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
    stripe: c => slab(c) + '<path d="M-7-5h14M-7 4h14" stroke="#F3DCC8" stroke-width="3"/>',
    honey: c => slab(c) + '<path d="M-4-12v24M1-12v24M-7-6h14M-7 0h14M-7 6h14" stroke="#000" stroke-width="1" opacity=".2"/>',
    sheets: c => [-8, -2, 4].map((x, i) =>
      `<rect x="${x}" y="-11" width="4.5" height="22" rx="2" fill="${c}" opacity="${1 - i * 0.15}"/>`).join(''),
    wrap: c => slab(c) + '<path d="M-7-8l14 6M-7 0l14 6M-7 8l14-12M-7-2l14-9" stroke="#F1E2CF" stroke-width="1" opacity=".8"/>'
  };
  const CHAR = '<path d="M-6-3l12-3M-6 6l12-3" stroke="#2B160B" stroke-width="1.6" stroke-linecap="round" opacity=".35"/>';
  const GLOSS = '<ellipse cx="-2" cy="-5" rx="1.8" ry="4" fill="#fff" opacity=".35"/>';
  const SALT = '<g fill="#fff"><circle cx="3" cy="-7" r=".9"/><circle cx="-3" cy="1" r=".9"/><circle cx="2" cy="8" r=".9"/></g>';
  const LEMON = '<g transform="translate(76 78)"><path d="M-12 0a12 12 0 0 0 24 0z" fill="#F4D24C" stroke="#E3B928" stroke-width="1.5"/>' +
    '<path d="M0 0v10M0 0l-7 7M0 0l7 7" stroke="#FBEAA0" stroke-width="1"/></g>';
  const FOIL = '<path d="M18 64L28 36 48 31 72 34 84 44 82 70 60 77 32 75Z" fill="#C9CCD1" stroke="#9AA0A8" stroke-width="1.5" stroke-linejoin="round"/>' +
    '<path d="M28 54C32 42 68 39 74 51 76 62 34 66 28 54Z" fill="#E7B8A8"/>' +
    '<path d="M34 52q4-5 8 0t8 0 8 0 8 0M38 46q4 3 8 0t8 0 8 0" fill="none" stroke="#C98C7C" stroke-width="1.5"/>' +
    '<rect x="54" y="40" width="11" height="7" rx="1.5" fill="#F5DC7A"/>';
  const ART = {
    tongue: ['slab', '#B8705A'], heart: ['blob', '#8C2F2B'], liver: ['blob', '#5A2414'],
    gullet: ['ring', '#D4A68A'], trachea: ['ring', '#DCC09C'], temple: ['slab', '#9A5A44'],
    spleen: ['slab', '#4E1F1A'], largeintestine: ['curl', '#E0AE86'], rectum: ['ring', '#C98A70'],
    honeycomb: ['honey', '#D6C09C'], booktripe: ['sheets', '#8E877C'], smallintestine: ['curl', '#ECC39A'],
    brain: 'foil', livercaul: ['wrap', '#6A2A1A'], penis: ['ring', '#B47A68'], testicles: ['ball', '#E2C29E'],
    birthcanal: ['ring', '#DBA48E'], uterus: ['curl', '#DF9F88'], choiceuterus: ['curl', '#E9B09A'],
    neck: ['blob', '#C98A5A'], shoulder: ['slab', '#8A4630'], bacon: ['stripe', '#C25F48'], breast: ['slab', '#ECD5B6'],
    organ: [['blob', '#5A2414'], ['curl', '#E0AE86'], ['honey', '#D6C09C'], ['ring', '#C98A70']],
    set: [['slab', '#B8705A'], ['blob', '#8C2F2B'], ['curl', '#E0AE86'], ['ring', '#D4A68A'], ['slab', '#8A4630']]
  };

  function dishArt(dish) {
    const art = ART[dish.id];
    if (!art) return '';
    const ing = dish.ingredients || '';
    let body = FOIL;
    if (art !== 'foil') {
      const pieces = Array.isArray(art[0]) ? art : Array(4).fill(art);
      const extras = (/tare|miso/i.test(ing) ? GLOSS : '') + (/salt/i.test(ing) ? SALT : '');
      const n = pieces.length;
      body = '<path d="M10 90L24 76" stroke="#A87B45" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M22 78L88 12" stroke="#D8B27A" stroke-width="2.5" stroke-linecap="round"/>' +
        pieces.map(([shape, color], i) => {
          const t = (i + 0.5) / n;
          return `<g transform="translate(${28 + 52 * t} ${72 - 52 * t}) rotate(-45) scale(${n > 4 ? 0.85 : 1})">` +
            PIECE[shape](color) + (shape === 'sheets' ? '' : CHAR) + extras + '</g>';
        }).join('');
    }
    if (/lemon/i.test(ing)) body += LEMON;
    return '<svg viewBox="0 0 100 100" aria-hidden="true">' +
      '<ellipse cx="50" cy="54" rx="47" ry="38" fill="var(--paper-raised)" stroke="var(--line)" stroke-width="1.5"/>' +
      body + '</svg>';
  }
const tokyo = SAMPLES.find(s => s.id === 'tokyo');
const missing = tokyo.dishes.filter(d => !dishArt(d)).map(d => d.id);
console.error('dishes', tokyo.dishes.length, 'missing art:', missing.join(',') || 'none');
const cells = tokyo.dishes.filter(d => ['trachea','testicles','neck','shoulder','bacon','breast','set'].includes(d.id)).map((d, i) => `<g transform="translate(${(i % 5) * 110} ${Math.floor(i / 5) * 125})">${dishArt(d).replace('<svg ', '<svg width="100" height="100" ')}<text x="50" y="114" font-size="10" text-anchor="middle" font-family="Helvetica">${d.en}</text></g>`);
console.log(`<svg xmlns="http://www.w3.org/2000/svg" width="550" height="625"><rect width="100%" height="100%" fill="#EFDFC4"/>${cells.join('')}</svg>`.replaceAll('var(--paper-raised)', '#FFFBF2').replaceAll('var(--line)', '#E1D2B9'));
