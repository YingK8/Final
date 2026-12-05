  'use strict';

  /*
    Text extracted from the two sample photos.
    Night cart: red cart sign (all 11 items); the 小份/大份 price bands come from the
    second supplied stall photo, since the cart sign itself shows no prices.
    Tokyo: the menu on the leather board — head cuts, offal, rare cuts, cuts and the
    ¥900 set, with the printed English names and ¥140/¥220/¥320/¥525 bands.
    Descriptions and origins are written for this prototype, not printed on the menus.
  */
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

  SAMPLES.forEach(sample => {
    sample.byId = Object.fromEntries(sample.dishes.map(dish => [dish.id, dish]));
  });

  const SCREENS = {
    scan: 'screen-scan',
    reading: 'screen-reading',
    error: 'screen-error',
    menu: 'screen-menu'
  };

  const el = id => document.getElementById(id);
  const dialog = el('dish-dialog');

  const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = value => String(value).replace(/[&<>"']/g, c => ESCAPES[c]);

  /*
    Photo → palette. Pixels are split into low / mid / high luma bands; each band's
    colour is its most common 512-bin colour, with votes weighted by chroma so a red
    sign beats a black sky in the same band. Band share (pixel count) decides the UI
    role, so the UI keeps the photo's histogram: biggest → paper, next → tan, smallest → accent.
    Contrast is then nudged until text and the accent stay readable.
  */
  const WHITE = [255, 255, 255], BLACK = [0, 0, 0];
  const DARK = [30, 23, 18], LIGHT = [255, 251, 242];
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const hex = c => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
  const lum = c => {
    const [r, g, b] = c.map(v => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a, b) => {
    const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };
  const push = (c, other, toward, min) => {
    for (let i = 0; i < 20 && contrast(c, other) < min; i++) c = mix(c, toward, 0.15);
    return c;
  };

  function extractPalette(img) {
    const S = 64;
    const canvas = Object.assign(document.createElement('canvas'), { width: S, height: S });
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, S, S);
    const px = ctx.getImageData(0, 0, S, S).data; // throws on a tainted canvas (file://)
    const bands = [0, 1, 2].map(() => ({ n: 0, bins: new Map() }));
    for (let i = 0; i < px.length; i += 4) {
      const r = px[i], g = px[i + 1], b = px[i + 2];
      const band = bands[Math.min(2, Math.floor((0.2126 * r + 0.7152 * g + 0.0722 * b) / 85))];
      band.n++;
      const key = (r >> 5) << 6 | (g >> 5) << 3 | (b >> 5);
      if (!band.bins.has(key)) band.bins.set(key, [0, 0, 0, 0, 0]);
      const bin = band.bins.get(key);
      bin[0] += r; bin[1] += g; bin[2] += b; bin[3]++;
      bin[4] += 0.15 + (Math.max(r, g, b) - Math.min(r, g, b)) / 255; // chroma-weighted vote
    }
    const out = bands.filter(b => b.n).map(b => {
      const top = [...b.bins.values()].reduce((best, bin) => bin[4] > best[4] ? bin : best);
      return { rgb: top.slice(0, 3).map(v => v / top[3]), share: b.n / (S * S) };
    }).sort((a, b) => b.share - a.share);
    while (out.length < 3) out.push({ rgb: mix(out[0].rgb, out.length === 1 ? WHITE : BLACK, 0.5), share: 0 });
    return out;
  }

  function applyPalette(img) {
    let bands;
    try { bands = extractPalette(img); } catch (err) {
      console.warn('Palette: photo pixels unreadable, keeping default colours. Serve over http, not file://.', err);
      return;
    }
    let [paper, surface, accent] = bands.map(b => b.rgb);
    const dark = contrast(paper, WHITE) > contrast(paper, BLACK);
    const ink = dark ? LIGHT : DARK;
    const muted = () => mix(ink, paper, 0.3);
    for (let i = 0; i < 20 && contrast(muted(), paper) < 4.5; i++) paper = mix(paper, dark ? BLACK : WHITE, 0.15);
    const tan = push(mix(surface, paper, 0.5), ink, paper, 4.5);
    accent = push(accent, paper, ink, 3);
    const onAccent = contrast(accent, WHITE) > contrast(accent, BLACK) ? WHITE : BLACK;

    const tokens = {
      paper, ink, tan, accent,
      'paper-raised': mix(paper, dark ? LIGHT : WHITE, dark ? 0.07 : 0.5),
      muted: muted(),
      line: mix(paper, ink, 0.15),
      'tan-soft': mix(tan, paper, 0.5),
      'accent-dark': mix(accent, ink, 0.2),
      'on-accent': onAccent
    };
    const root = document.documentElement.style;
    Object.entries(tokens).forEach(([name, c]) => root.setProperty('--' + name, hex(c)));
    root.colorScheme = dark ? 'dark' : 'light';

    console.assert(contrast(muted(), paper) >= 4.5 && contrast(tan, ink) >= 4.5 &&
      contrast(accent, paper) >= 3 && contrast(accent, onAccent) >= 4.5, 'Palette contrast', tokens);
  }

  const PHOTOS = window.DISH_PHOTOS || {};
  const safeUrl = url => /^https?:\/\//i.test(url) ? url : '#'; // credits come from a third-party API
  const dishPicture = dish => PHOTOS[dish.id]
    ? '<img src="' + esc(PHOTOS[dish.id].src) + '" alt="" loading="lazy">'
    : ''; // scraped photos only: no photo, empty tile

  let selectedSample = SAMPLES[0];
  let activeSample = SAMPLES[0];
  let lastScanned = null;
  let lang = 'en';
  let filter = 'all';
  let currentScreen = 'scan';
  let currentDish = null;
  let scanTimer = null;
  let scanRun = 0;

  function names(dish) {
    return lang === 'en'
      ? { primary: dish.en, secondary: dish.native + ' · ' + dish.roman }
      : { primary: dish.native, secondary: dish.roman + ' · ' + dish.en };
  }

  function show(name, focus = true) {
    Object.keys(SCREENS).forEach(key => {
      el(SCREENS[key]).hidden = key !== name;
    });
    currentScreen = name;
    window.scrollTo(0, 0);
    if (focus) {
      const title = el(SCREENS[name]).querySelector('[data-screen-title]');
      if (title) title.focus({ preventScroll: true });
    }
  }

  function updateLangButtons() {
    el('lang-en').setAttribute('aria-pressed', String(lang === 'en'));
    el('lang-native').setAttribute('aria-pressed', String(lang === 'native'));
  }

  function renderRecent() {
    const box = el('recent');
    if (!lastScanned) {
      box.innerHTML = '<p class="recent-empty t-sm muted">Menus you scan show up here.</p>';
      return;
    }
    box.innerHTML =
      '<button class="recent-card" type="button" data-open-menu>' +
        '<span class="thumb" aria-hidden="true">' + esc(lastScanned.native.charAt(0)) + '</span>' +
        '<span>' +
          '<span class="recent-name">' + esc(lastScanned.name + ' · ' + lastScanned.native) + '</span>' +
          '<span class="recent-meta t-sm muted">' + lastScanned.dishes.length + ' dishes · Scanned just now</span>' +
        '</span>' +
        '<span class="chev" aria-hidden="true">›</span>' +
      '</button>';
  }

  function renderChips() {
    const chip = (id, label, count) =>
      '<button class="chip" type="button" data-filter="' + id + '" aria-pressed="' + (filter === id) + '">' +
        esc(label) + ' <span class="count">' + count + '</span>' +
      '</button>';
    el('chips').innerHTML =
      chip('all', 'All', activeSample.dishes.length) +
      activeSample.sections.map(section =>
        chip(section.id, section.short, activeSample.dishes.filter(d => d.section === section.id).length)
      ).join('');
  }

  function renderMenu() {
    const sections = filter === 'all'
      ? activeSample.sections
      : activeSample.sections.filter(section => section.id === filter);
    const count = sections.reduce(
      (n, section) => n + activeSample.dishes.filter(d => d.section === section.id).length,
      0
    );

    el('menu-list').innerHTML = sections.map(section => {
      const dishes = activeSample.dishes.filter(d => d.section === section.id);
      return '<section class="menu-section" aria-labelledby="sec-' + section.id + '">' +
        '<h2 class="section-title" id="sec-' + section.id + '">' + esc(section.label) + '</h2>' +
        '<ul class="dish-list">' +
          dishes.map(dish => {
            const n = names(dish);
            return '<li>' +
              '<button class="dish-row" type="button" data-dish="' + dish.id + '">' +
                '<span class="thumb" aria-hidden="true">' + dishPicture(dish) + '</span>' +
                '<span class="dish-text">' +
                  '<span class="dish-name">' + esc(n.primary) + '</span>' +
                  '<span class="dish-sub">' + esc(n.secondary) + '</span>' +
                  '<span class="dish-taste">' + esc(dish.taste) + '</span>' +
                '</span>' +
                '<span class="dish-price">¥' + esc(dish.price) + '</span>' +
              '</button>' +
            '</li>';
          }).join('') +
        '</ul>' +
      '</section>';
    }).join('');

    el('filter-status').textContent = filter === 'all'
      ? 'Showing all ' + count + ' dishes.'
      : 'Showing ' + count + ' dishes in ' + activeSample.sections.find(s => s.id === filter).label + '.';
  }

  function renderMenuScreen() {
    el('menu-title').textContent = activeSample.name + ' · ' + activeSample.native;
    el('menu-meta').textContent =
      activeSample.meta + ' · ' + activeSample.dishes.length + ' dishes · Scanned just now';
    el('lang-en').textContent = 'EN';
    el('lang-native').textContent = activeSample.langLabel;
    updateLangButtons();
    renderChips();
    renderMenu();
  }

  function renderDish(id, focusTitle = false) {
    const dish = activeSample.byId[id];
    if (!dish) return;
    currentDish = id;
    const n = names(dish);

    const photo = PHOTOS[dish.id];
    el('dish-hero-char').innerHTML = dishPicture(dish);
    el('dish-hero-char').setAttribute('aria-label',
      (photo ? 'Photo of ' : 'No photo found for ') + dish.en);
    el('dish-credit').hidden = !photo;
    el('dish-credit').innerHTML = photo
      ? 'Photo: <a href="' + esc(safeUrl(photo.landing_url)) + '" target="_blank" rel="noopener">' + esc(photo.title) + '</a>' +
        ' by ' + esc(photo.creator) + ', <a href="' + esc(safeUrl(photo.license_url)) + '" target="_blank" rel="noopener">' +
        esc(photo.license) + '</a>'
      : '';
    el('dish-title').textContent = n.primary;
    el('dish-sub').textContent = n.secondary;

    let meta = '<span class="price">¥' + esc(dish.price) + '</span>';
    if (dish.heat) meta += '<span class="tag">' + esc(dish.heat) + '</span>';
    meta += dish.tags.map(tag => '<span class="tag">' + esc(tag) + '</span>').join('');
    el('dish-meta').innerHTML = meta;

    el('dish-ingredients').textContent = dish.ingredients;
    el('dish-desc').textContent = dish.desc;
    el('dish-origin').textContent = dish.origin;

    el('dish-pairings').innerHTML = dish.pairings.map(pairingId => {
      const pairing = activeSample.byId[pairingId];
      const pn = names(pairing);
      return '<button class="pairing" type="button" data-dish="' + pairing.id + '">' +
        '<span>' +
          '<span class="pname">' + esc(pn.primary) + '</span>' +
          '<span class="psub">' + esc(pn.secondary) + '</span>' +
        '</span>' +
        '<span class="pprice">¥' + esc(pairing.price) + '</span>' +
      '</button>';
    }).join('');

    el('dish-allergens').innerHTML = '<strong>Allergens:</strong> ' + esc(dish.allergens);

    document.querySelector('.sheet-body').scrollTop = 0;
    if (focusTitle) el('dish-title').focus({ preventScroll: true });
  }

  function openDish(id) {
    renderDish(id);
    if (!dialog.open) dialog.showModal();
    el('dish-close').focus();
  }

  function openScannedSample(sample) {
    activeSample = sample;
    lang = 'en';
    filter = 'all';
    renderMenuScreen();
    show('menu');
  }

  function selectSample(id) {
    selectedSample = SAMPLES.find(sample => sample.id === id) || SAMPLES[0];
    el('scan-photo').src = selectedSample.photo;
    el('scan-photo').alt = 'Sample menu photo: ' + selectedSample.photoAlt;
    document.querySelectorAll('[data-sample]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.sample === selectedSample.id));
    });
  }

  function cancelScanTimer() {
    if (scanTimer) {
      clearInterval(scanTimer);
      scanTimer = null;
    }
  }

  function startScan() {
    cancelScanTimer();
    const run = ++scanRun;
    const sample = selectedSample;

    el('reading-source').textContent = sample.name + ' · ' + sample.meta;
    el('reading-photo').src = sample.photo;
    el('reading-photo').alt = 'Menu photo being read: ' + sample.photoAlt;
    show('reading');

    const total = sample.dishes.length;
    const bar = el('scan-progress');
    bar.max = total;
    bar.value = 0;
    bar.textContent = '0 of ' + total;
    el('reading-status').textContent = 'Reading dish 1 of ' + total + '…';

    let n = 0;
    scanTimer = setInterval(() => {
      if (run !== scanRun) return;
      n += 1;
      bar.value = n;
      bar.textContent = n + ' of ' + total;
      el('reading-status').textContent = n < total
        ? 'Reading dish ' + (n + 1) + ' of ' + total + '…'
        : 'Found all ' + total + ' dishes.';

      if (n >= total) {
        cancelScanTimer();
        window.setTimeout(() => {
          if (run !== scanRun) return;
          lastScanned = sample;
          renderRecent();
          openScannedSample(sample);
        }, 450);
      }
    }, 170);
  }

  function cancelScan() {
    scanRun += 1;
    cancelScanTimer();
    show('scan');
  }

  function setLang(next) {
    lang = next;
    updateLangButtons();
    renderMenu();
    if (dialog.open && currentDish) renderDish(currentDish);
  }

  const notWired = () =>
    window.alert("Upload isn't wired in this prototype. Pick a sample under the viewfinder and tap “Scan menu”.");

  el('scan-btn').addEventListener('click', startScan);
  el('upload-btn').addEventListener('click', notWired);
  el('upload-error').addEventListener('click', notWired);
  el('cancel-reading').addEventListener('click', cancelScan);
  el('error-demo').addEventListener('click', () => show('error'));
  el('error-back').addEventListener('click', () => show('scan'));
  el('retake').addEventListener('click', startScan);
  el('back-to-scan').addEventListener('click', () => show('scan'));
  el('rescan').addEventListener('click', () => show('scan'));
  el('recent').addEventListener('click', event => {
    if (event.target.closest('[data-open-menu]') && lastScanned) openScannedSample(lastScanned);
  });
  el('lang-en').addEventListener('click', () => setLang('en'));
  el('lang-native').addEventListener('click', () => setLang('native'));

  document.querySelector('.sample-bar').addEventListener('click', event => {
    const button = event.target.closest('[data-sample]');
    if (button) selectSample(button.dataset.sample);
  });

  el('chips').addEventListener('click', event => {
    const chip = event.target.closest('[data-filter]');
    if (!chip) return;
    filter = chip.dataset.filter;
    renderChips();
    renderMenu();
  });

  el('menu-list').addEventListener('click', event => {
    const row = event.target.closest('[data-dish]');
    if (row && !dialog.open) openDish(row.dataset.dish);
  });

  el('dish-pairings').addEventListener('click', event => {
    const pairing = event.target.closest('[data-dish]');
    if (pairing) renderDish(pairing.dataset.dish, true);
  });

  el('dish-close').addEventListener('click', () => dialog.close());
  el('sheet-back').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (dialog.open) {
      event.preventDefault();
      dialog.close();
    } else if (currentScreen === 'reading') {
      cancelScan();
    }
  });

  el('scan-photo').addEventListener('load', event => applyPalette(event.target));

  selectSample('cart');
  renderMenuScreen();
  renderRecent();
  show('scan', false);
