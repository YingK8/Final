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
const h = s => [1,3,5].map(i => parseInt(s.slice(i, i + 2), 16));
const cases = { cart: ['#0b0f0f','#f74f2f','#f7b7ac'], tokyo: ['#b06e0d','#512a07','#ead2b2'], grey: ['#e6d5ca','#928e8f','#524c4a'], mid: ['#808080','#7f7f7f','#818181'] };
for (const [name, cols] of Object.entries(cases)) {
  const props = {};
  globalThis.document = { documentElement: { style: { setProperty: (k, v) => props[k] = v } } };
  extractPalette = () => cols.map(c => ({ rgb: h(c) }));
  let failed = false; const orig = console.assert; console.assert = (ok, ...m) => { if (!ok) failed = true; };
  applyPalette(null); console.assert = orig;
  console.log(name, failed ? 'FAIL' : 'ok', props['--paper'], props['--tan'], props['--accent'], props['--ink'], 'on-accent', props['--on-accent']);
}
