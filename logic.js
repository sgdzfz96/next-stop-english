/* Reine Logik: Einheiten lesen, Antworten vergleichen, Lektionen bauen */
const strip = s => s.replace(/[\[\]]/g, '');
function sentence(en, alts, de) {
  const gaps = [...en.matchAll(/\[(.+?)\]/g)].map(m => m[1]);
  return { kind: 's', raw: en, en: strip(en), alts: alts.map(strip), de, gap: gaps };
}
function parseUnit(r) {
  return { id: r[0], level: r[1], title: r[2], sub: r[3], tip: r[4].split('\n'),
    words: r[5].split('\n').map(l => { const [en, de] = l.split('='); return { kind: 'w', en, alts: [], de, gap: [] }; }),
    sents: r[6].split('\n').map(l => { const [e, de] = l.split('='); const [a, ...b] = e.split('|').map(x => x.trim()); return sentence(a, b, de.trim()); }) };
}
const BASE = RAW.map(parseUnit);

const NUM = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
const SAME = { colour: 'color', favourite: 'favorite', neighbour: 'neighbor', rumour: 'rumor', realise: 'realize', realised: 'realized', cancelled: 'canceled', travelling: 'traveling', mum: 'mom', film: 'movie', films: 'movies', flat: 'apartment', flats: 'apartments', okay: 'ok', tv: 'television', behaviour: 'behavior', honour: 'honor', centre: 'center', shop: 'store', bicycle: 'bike' };
function norm(s) {
  s = ' ' + String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[-–—]/g, ' ') + ' ';
  s = s.replace(/\b(do|does|did|is|are|was|were|has|have|had|should|would|could|must)nt\b/g, "$1n't").replace(/\bim\b/g, "i'm").replace(/\b(can|won)t\b/g, "$1't").replace(/\b(i|you|we|they)ve\b/g, "$1've").replace(/(\d+):00/g, '$1').replace(/o'clock/g, 'oclock')
    .replace(/\bcan't\b|\bcannot\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/\bshan't\b/g, 'shall not')
    .replace(/n't\b/g, ' not').replace(/\blet's\b/g, 'let us').replace(/\bgonna\b/g, 'going to').replace(/\bi'm\b/g, 'i am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will')
    .replace(/'d (better|been|had|never)\b/g, ' had $1').replace(/'d\b/g, ' would')
    .replace(/\b(he|she|it|that|there|what|where|who|how|when|here)'s (got|been|had|lost|gone|finished)\b/g, '$1 has $2')
    .replace(/\b(he|she|it|that|there|what|where|who|how|when|here|name)'s\b/g, '$1 is')
    .replace(/[^a-z0-9äöüß ]/g, '');
  return s.split(/\s+/).filter(Boolean).map(w => /^\d+$/.test(w) && +w <= 20 ? NUM[+w] : SAME[w] || w);
}
function lev(a, b) {
  let p = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { const q = [i];
    for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; }
  return p[b.length];
}
const LEX = new Set(BASE.flatMap(u => [...u.words, ...u.sents].flatMap(c => [c.en, ...c.alts].flatMap(norm))));
/* 'ok' | 'typo' | 'no'. Als Tippfehler zählt nie eine andere Wortform (work/works) oder ein anderes echtes Wort. */
function compare(given, target) {
  const drop = a => a[0] === 'to' && a.length > 1 ? a.slice(1) : a;
  const g = drop(norm(given)), t = drop(norm(target));
  if (g.join(' ') === t.join(' ')) return 'ok';
  if (g.join('') === t.join('') && g.length) return 'typo';
  if (g.length !== t.length) return 'no';
  let typos = 0;
  for (let i = 0; i < g.length; i++) { if (g[i] === t[i]) continue;
    const a = g[i], b = t[i];
    const swap = a.length === b.length && [...a].sort().join('') === [...b].sort().join('') && lev(a, b) === 2;
    if (b.length < 5 || LEX.has(a) || (a.startsWith(b) && a !== b + b[b.length - 1]) || b.startsWith(a) || /(s|d|ing)$/.test(a) !== /(s|d|ing)$/.test(b) || !(lev(a, b) === 1 || swap)) return 'no';
    typos++; }
  return typos <= 1 + t.length / 6 ? 'typo' : 'no';
}
function judge(given, c, strict) {
  let best = 'no';
  for (const t of strict ? [c.en] : [c.en, ...c.alts]) { const r = compare(given, t); if (r === 'ok') return r; if (r === 'typo') best = r; }
  return best;
}
/* Welche Wörter des Ziels kommen in der Antwort in richtiger Reihenfolge vor? */
function hits(given, target) {
  const words = target.split(/\s+/), g = norm(given);
  const t = []; words.forEach((w, i) => norm(w).forEach(x => t.push([x, i])));
  const L = Array.from({ length: g.length + 1 }, () => Array(t.length + 1).fill(0));
  for (let i = g.length - 1; i >= 0; i--) for (let j = t.length - 1; j >= 0; j--)
    L[i][j] = g[i] === t[j][0] ? 1 + L[i + 1][j + 1] : Math.max(L[i + 1][j], L[i][j + 1]);
  const miss = new Set(); let i = 0, j = 0;
  while (j < t.length) { if (i < g.length && g[i] === t[j][0]) { i++; j++; } else if (i < g.length && L[i + 1][j] >= L[i][j + 1]) i++; else { miss.add(t[j][1]); j++; } }
  return { words: words.map((w, k) => ({ w, ok: !miss.has(k) })), score: t.length ? L[0][0] / t.length : 0 };
}
/* Beste Übereinstimmung mit einer der Lösungen */
function bestHits(given, c, strict) {
  return (strict ? [c.en] : [c.en, ...c.alts]).map(t => ({ ...hits(given, t), t })).sort((a, b) => b.score - a.score)[0];
}
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const tokens = s => s.split(/\s+/).map(w => w.replace(/^[("„]+|[.,!?;:")“]+$/g, '')).filter(Boolean)
  .map((w, i) => i === 0 && !/^(I|I'.+|London|Vienna|English|German|Anna|Tom)$/.test(w) ? w.toLowerCase() : w);

/* Fünf Lektionen je Einheit: kennenlernen, kennenlernen, vertiefen, frei anwenden, Prüfung */
const LESSONS = ['Erste Wörter', 'Mehr davon', 'Hören und bauen', 'Schreiben und sprechen', 'Prüfung'];
function plan(u, k, review) {
  const w = i => u.id + ':w' + i, s = i => u.id + ':s' + i, q = [], add = (id, type) => q.push({ id, type });
  const nw = u.words.length, ns = u.sents.length;
  if (k === 0 || k === 1) {
    const h = Math.ceil(nw / 2), ws = [...Array(nw).keys()].filter(i => k ? i >= h : i < h), ss = (k ? [4, 5, 6] : [0, 1, 2, 3]).filter(i => i < ns);
    if (!k) q.push({ id: u.id + ':tip', type: 'tip' });
    ws.forEach((i, n) => { add(w(i), 'intro'); if (n % 2) { add(w(i), 'pickde'); add(w(ws[n - 1]), 'pick'); } });
    if (ws.length % 2) add(w(ws[ws.length - 1]), 'pick');
    q.push({ id: w(ws[0]), type: 'match', ids: ws.map(w) });
    ss.forEach((i, n) => { add(s(i), 'bank'); if (n % 2) add(s(ss[n - 1]), 'gap'); });
    add(s(ss[0]), 'read'); add(s(ss[1]), 'listenbank'); add(s(ss[ss.length - 1]), 'gap');
  } else if (k === 2) {
    [7, 8, 9].filter(i => i < ns).forEach(i => { add(s(i), 'bank'); add(s(i), 'gap'); });
    shuffle([...Array(nw).keys()]).slice(0, 3).forEach(i => add(w(i), 'typew'));
    [0, 1, 4].forEach(i => add(s(i), 'listen')); [2, 7].filter(i => i < ns).forEach(i => add(s(i), 'read'));
    add(s(5), 'type');
  } else if (k === 3) {
    [0, 2, 4, 6, 8].filter(i => i < ns).forEach(i => add(s(i), 'type'));
    [1, 3, 5].forEach(i => add(s(i), 'say')); [7, 9].filter(i => i < ns).forEach(i => add(s(i), 'listen'));
    shuffle([...Array(nw).keys()]).slice(0, 3).forEach(i => add(w(i), 'typew'));
  } else {
    const o = shuffle([...Array(ns).keys()]); o.forEach((i, n) => add(s(i), ['type', 'say', 'type', 'listen', 'type'][n % 5]));
    shuffle([...Array(nw).keys()]).slice(0, 3).forEach(i => add(w(i), 'typew'));
  }
  const rest = k > 1 ? spread(q) : q;
  const at = rest[0].type === 'tip' ? 1 : 0;
  rest.splice(at, 0, ...review);
  return rest;
}
/* Mischen, ohne dieselbe Karte zweimal hintereinander */
function spread(q) {
  const out = [], pool = shuffle(q);
  while (pool.length) { const last = out.length && out[out.length - 1].id; let i = pool.findIndex(x => x.id !== last && !(x.type !== 'bank' && pool.some(y => y.id === x.id && y.type === 'bank'))); if (i < 0) i = 0; out.push(pool.splice(i, 1)[0]); }
  return out;
}
function reviewType(id, card) {
  const word = /:w\d+$/.test(id), b = card.b || 0, r = a => a[Math.random() * a.length | 0];
  if (card.m && card.x) return card.x;
  if (word) return b < 2 ? r(['pick', 'pickde']) : 'typew';
  return b < 2 ? r(['bank', 'gap']) : b < 4 ? r(['listen', 'type', 'read']) : r(['type', 'say']);
}
const STEP = [0, 1, 2, 4, 9, 20, 45];
