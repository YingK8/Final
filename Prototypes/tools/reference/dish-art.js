// SVG dish illustrations, removed from menumatic-task-1-menu.html on 2026-11-30 when the app switched to
// scraped photos only. Kept for reference. Was used as: thumb/hero innerHTML = dishArt(dish).
  /*
    Dish illustrations: a plated skewer drawn in SVG. Each dish picks a piece shape and
    colour; garnish is read from its ingredients (lemon → wedge, salt → flecks, tare/miso → glaze).
    Dishes without an entry keep the character thumbnail.
  */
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
    neck: ['blob', '#C98A5A'], shoulder: ['slab', '#8A4630'], bacon: ['stripe', '#C25F48'], breast: ['slab', '#E0C29C'],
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
