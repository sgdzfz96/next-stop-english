{
const $ = s => document.querySelector(s), app = $('#app'), nav = $('nav'), foot = $('#foot');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clone = o => JSON.parse(JSON.stringify(o));
const dayNo = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
const plural = (n, a, b) => n + ' ' + (n === 1 ? a : b);
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${{
  sound: '<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11.500a6.5 6.5 0 0013 0M12 18v3"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>', check: '<path d="M5 12.500l4.5 4.500L19 7.500"/>',
  path: '<path d="M7 4v16M7 6h9M7 12h11M7 18h6"/><circle cx="7" cy="6" r="2.200" fill="currentColor"/><circle cx="7" cy="12" r="2.200" fill="currentColor"/><circle cx="7" cy="18" r="2.200" fill="currentColor"/>',
  redo: '<path d="M5 12a7 7 0 107-7H7M10 2L7 5l3 3"/>', chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>', bars: '<path d="M5 20v-7M12 20V5M19 20v-11"/>' }[n]}</svg>`;

/* ---------- Speicher: sofort im Browser, dauerhaft in der privaten Datenbank ---------- */
const LS = 'next-stop-english', LSS = LS + '-session';
let mem = { state: { done: {}, days: {}, set: { goal: 30, speak: true, auto: true, t: 0 }, start: '' }, cards: {}, own: { items: {} }, gen: [] };
const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const write = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} };
{ const m = read(LS); if (m && m.state) mem = m; }
/* Schlüssel und Texte aus einer Sicherungsdatei gelten als fremd: nur Erwartetes übernehmen */
const okKey = k => /^[\w-]{1,40}$/.test(k) && !['__proto__', 'constructor', 'prototype'].includes(k);
const str = (v, n) => String(v ?? '').slice(0, n), arr = v => Array.isArray(v) ? v : [];
function cleanUnit(u) {
  const c = { title: str(u?.title, 40), sub: str(u?.sub, 80), tip: arr(u?.tip).slice(0, 8).map(x => str(x, 400)), words: arr(u?.words).slice(0, 12).map(w => ({ en: str(w?.en, 80), de: str(w?.de, 100) })).filter(w => w.en && w.de), sents: arr(u?.sents).slice(0, 12).map(w => ({ en: str(w?.en, 240), de: str(w?.de, 300), alts: arr(w?.alts).slice(0, 5).map(x => str(x, 240)) })).filter(w => w.en && w.de) };
  return c.title && c.words.length >= 5 && c.sents.length >= 8 ? c : null;
}
function merge(name, r) {
  if (name === 'state') { const s = mem.state;
    for (const f of ['done', 'days']) for (const k in r[f] || {}) if (okKey(k)) s[f][k] = Math.max(s[f][k] || 0, +r[f][k] || 0);
    if ((r.set?.t || 0) >= (s.set.t || 0)) { s.set = { goal: +r.set?.goal || 30, speak: r.set?.speak !== false, auto: r.set?.auto !== false, net: r.set?.net !== false, kb: !!mem.state.set.kb, t: +r.set?.t || 0 }; if (BASE.some(u => u.id === r.start)) s.start = r.start; }
  } else if (name === 'own') { for (const k in r.items || {}) { const o = r.items[k]; if (okKey(k) && o?.en && o.de && !mem.own.items[k]) mem.own.items[k] = { en: str(o.en, 300), de: str(o.de, 300), why: str(o.why, 400), alts: arr(o.alts).slice(0, 5).map(x => str(x, 240)), ...(o.mend ? { mend: 1 } : {}) }; } }
  else if (name.startsWith('cards-')) { const c = mem.cards[name.slice(6)] ??= {}; for (const k in r.c || {}) if (okKey(k) && r.c[k] && (!c[k] || (r.c[k].s || 0) > (c[k].s || 0))) { const o = r.c[k]; c[k] = { b: +o.b || 0, w: +o.w || 0, m: +o.m || 0, d: +o.d || 0, s: +o.s || 0, u: +o.u || 0 }; if (/^[a-z]+$/.test(o.x || '')) c[k].x = o.x; } }
}
/* Sicherung: eine Datei statt eines Kontos */
function exportData() {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: LS, v: 1, mem })], { type: 'application/json' }));
  const d = new Date(); a.download = `next-stop-english-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.json`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
async function importData(file) {
  try { if (file.size > 8e6) throw 0; const o = JSON.parse(await file.text()); if (o.app !== LS || !o.mem?.state) throw 0; const m = o.mem;
    merge('state', m.state); merge('own', m.own || {}); for (const u in m.cards || {}) if (okKey(u)) merge('cards-' + u, { c: m.cards[u] });
    arr(m.gen).slice(mem.gen.length, 2000).every(u => { const c = cleanUnit(u); if (c) mem.gen.push(c); return c; }); save(); saveMsg = 'Sicherung geladen. Dein Fortschritt ist wieder da.';
  } catch { saveMsg = 'Diese Datei ist keine Sicherung dieser App.'; } render();
}
let saveMsg = '';
function save() { write(LS, mem); }
const ready = true;

/* ---------- Karten und Wiederholung ---------- */
const units = () => BASE.concat(mem.gen.filter(Boolean).map((g, i) => genUnit(g, i)));
const genCache = new Map();
function genUnit(g, i) { if (!genCache.has(g)) genCache.set(g, { id: 'c-' + (i + 1), level: 'Endlos', title: g.title, sub: g.sub, tip: g.tip,
  words: g.words.map(w => ({ kind: 'w', en: w.en, de: w.de, alts: [], gap: [] })), sents: g.sents.map(s => sentence(s.en, s.alts, s.de)) }); return genCache.get(g); }
const unitOf = id => units().find(u => u.id === id) || EXTRA.find(u => u.id === id);
function item(id) {
  const [u, k] = id.split(':');
  if (u === 'own') { const o = mem.own.items[k] || S?.extra?.[k]; return o && { ...sentence(o.en, o.alts || [], o.de), why: o.why, mend: o.mend }; }
  const un = unitOf(u); return un && (k === 'tip' || k === 'tale' ? un : (k[0] === 'w' ? un.words : k[0] === 'q' ? un.quiz : un.sents)?.[+k.slice(1)]);
}
const card = id => { const [u, k] = id.split(':'); return mem.cards[u]?.[k]; };
function setCard(id, c) { const [u, k] = id.split(':'); (mem.cards[u] ??= {})[k] = c; save('cards-' + u); }
const allCards = () => Object.entries(mem.cards).flatMap(([u, cs]) => Object.entries(cs).map(([k, c]) => ({ id: u + ':' + k, ...c }))).filter(c => item(c.id));
const mistakes = () => allCards().filter(c => c.m > 0).sort((a, b) => (b.w || 0) - (a.w || 0));
const due = () => allCards().filter(c => !(c.m > 0) && c.d <= dayNo()).sort((a, b) => a.d - b.d);
function good(id, now = Date.now()) { const c = { b: 0, w: 0, m: 0, ...card(id) }; if (c.u !== dayNo()) { c.b = Math.min(6, c.b + 1); c.u = dayNo(); } c.m = Math.max(0, c.m - 1); c.d = dayNo() + (c.m ? 0 : Math.max(1, STEP[c.b])); c.s = now; setCard(id, c); }
function bad(id, type) { const c = { b: 0, w: 0, m: 0, ...card(id) }; c.b = Math.max(0, c.b - 2); c.w++; c.m = 2; c.x = type; c.d = dayNo(); c.s = Date.now(); setCard(id, c); }
function tick() { const d = dayNo(); mem.state.days[d] = (mem.state.days[d] || 0) + 1; save('state'); }
function streak() { let d = dayNo(), n = 0; if (!mem.state.days[d]) d--; while (mem.state.days[d]) { n++; d--; } return n; }
const today = () => mem.state.days[dayNo()] || 0;
function addOwn(en, de, why, mend) {
  en = strip(String(en || '')).trim().slice(0, 240); de = String(de || '').trim().slice(0, 300); if (!en || !de || en.split(' ').length > 28) return false;
  const hit = Object.entries(mem.own.items).find(([, o]) => o.en === en); const k = hit ? hit[0] : 'k' + Date.now().toString(36) + (Math.random() * 1e3 | 0);
  if (!hit) mem.own.items[k] = { en, de, why: String(why || '').slice(0, 400), alts: [], ...(mend ? { mend: 1 } : {}) }; save('own'); bad('own:' + k, 'type'); return true;
}

/* ---------- Ton ---------- */
/* Zu jedem festen Satz gibt es eine fertige Aufnahme in ton/. Nur für eigene Texte braucht es die Stimme des Geräts. */
const hasTTS = 'speechSynthesis' in window, canHear = () => true;
const tonId = t => { let a = 0x811c9dc5, b = 5381; for (const c of t.trim()) { const n = c.codePointAt(0); a = Math.imul(a ^ n, 16777619) >>> 0; b = (Math.imul(b, 33) ^ n) >>> 0; } return a.toString(36).padStart(7, '0') + (b % 1296).toString(36).padStart(2, '0'); };
const TONSET = new Set(TON.match(/.{9}/g)), tonFile = t => { const id = tonId(t); return TONSET.has(id) ? 'ton/' + id + '.mp3' : ''; };
const player = new Audio(); player.preload = 'auto'; let playEnd = null;
function stopPlay() { const f = playEnd; playEnd = null; try { player.pause(); } catch {} f?.('stop'); }
function playFile(src, rate) { return new Promise(res => {
  stopPlay(); let t, last = -1; const end = playEnd = v => { clearInterval(t); player.onended = player.onerror = null; if (playEnd === end) playEnd = null; res(v); };
  player.onended = () => end('ok'); player.onerror = () => end('Datei fehlt');
  player.src = src; player.defaultPlaybackRate = player.playbackRate = rate; player.preservesPitch = true; player.muted = false; player.volume = 1;
  let still = 0; t = setInterval(() => { if (player.currentTime === last) { if (++still >= 16) { player.pause(); end('kein Start'); } } else { still = 0; last = player.currentTime; } }, 500);
  Promise.resolve(player.play()).catch(e => { if (playEnd === end) end(e?.name || 'Fehler'); }); }); }
/* Die nächsten Aufnahmen vorab holen, damit sie sofort und auch offline da sind */
function preload(list) { if (location.protocol !== 'https:' || !navigator.serviceWorker?.controller) return; for (const t of list) { const f = tonFile(t); if (f) fetch(f).catch(() => {}); } }
const diag = { ton: '', mik: '', text: '' }; /* letzte technische Meldungen für den Selbsttest */
function hint(t) { const e = $('#toast'); e.textContent = t; e.hidden = !t; clearTimeout(hint.t); hint.t = setTimeout(() => e.hidden = true, 9000); }
const FUN = /Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Junior|Ralph|Kathy|Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley/;
/* Die beste englische Stimme: keine Scherzstimmen, lieber auf dem Gerät vorhanden */
function bestVoice() {
  const sc = v => (/^en[-_]GB/i.test(v.lang) ? 3 : /^en[-_]US/i.test(v.lang) ? 2 : 0) + (v.localService ? 2 : 0) + (/Daniel|Kate|Serena|Martha|Arthur|Samantha|Google|Natural|Enhanced|Premium/.test(v.name) ? 2 : 0) - (FUN.test(v.name) ? 20 : 0);
  return speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)).sort((a, b) => sc(b) - sc(a))[0];
}
if (hasTTS) { try { speechSynthesis.getVoices(); speechSynthesis.addEventListener?.('voiceschanged', () => {}); } catch {} }
let turn = 0, lastCancel = 0, unlock = 0, talkNow = null;
/* iPhones geben Ton erst frei, wenn beim ersten Tippen gesprochen wird */
document.addEventListener('click', () => { if (unlock || !hasTTS) return; unlock = 1; try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; u.lang = 'en-GB'; u.onend = u.onerror = () => { unlock = 2; }; setTimeout(() => { unlock = 2; }, 1500); speechSynthesis.speak(u); } catch { unlock = 2; } }, true);
const hush = () => { turn++; stopPlay(); try { if (hasTTS && unlock !== 1 && (speechSynthesis.speaking || speechSynthesis.pending)) { speechSynthesis.cancel(); lastCancel = Date.now(); } } catch {} };
function utter(text, rate, plain, me) { return new Promise((ok, no) => {
  const u = talkNow = new SpeechSynthesisUtterance(text), v = plain ? null : bestVoice(); u.lang = v ? v.lang.replace('_', '-') : plain ? 'en-US' : 'en-GB'; u.rate = rate; if (v) u.voice = v;
  const quiet = setTimeout(() => no({ error: 'kein Start' }), 3500), max = setTimeout(ok, 6000 + text.length * 160 / rate);
  const done = f => e => { clearTimeout(quiet); clearTimeout(max); f(e); };
  u.onstart = () => clearTimeout(quiet); u.onend = done(ok); u.onerror = done(no);
  try { speechSynthesis.resume(); speechSynthesis.speak(u); } catch (e) { done(no)({ error: String(e?.name) }); } }); }
async function speak(text, rate = 1) {
  hush(); const me = turn, f = tonFile(text); document.body.classList.add('talking'); let ok = false;
  try {
    if (f) { const v = await playFile(f, rate); if (me !== turn) return false; diag.ton = 'Aufnahme ' + v; if (v === 'ok') return ok = true; }
    if (!hasTTS) { hint(f ? 'Die Aufnahme lädt nicht. Prüfe deine Internetverbindung.' : 'Diesen eigenen Text kann dein Browser nicht vorlesen. Die Sätze der Lektionen gehen.'); return false; }
    /* Direkt nach einem Abbruch verschlucken manche Handys den nächsten Satz: kurz warten */
    const w = 120 - (Date.now() - lastCancel); if (w > 0) await new Promise(r => setTimeout(r, w));
    for (let n = 0; n < 2 && me === turn && !ok; n++) try { await utter(text, rate, n > 0, me); ok = true; diag.ton = 'Gerätestimme ok'; }
      catch (e) { if (me !== turn || /cancel|interrupt/.test(e?.error)) return false; diag.ton = (f ? diag.ton + ', ' : '') + 'Gerätestimme ' + (e?.error || 'Fehler'); speechSynthesis.cancel(); lastCancel = Date.now(); await new Promise(r => setTimeout(r, 150)); }
    if (!ok && me === turn) hint(f ? 'Der Ton startet gerade nicht. Prüfe die Internetverbindung oder mach unter „Fortschritt“ den Tontest.' : 'Diesen eigenen Text kann dein Gerät nicht vorlesen. Die Sätze der Lektionen gehen.');
  } finally { if (me === turn) document.body.classList.remove('talking'); }
  return ok;
}

/* ---------- Mikrofon: englische Erkennung des Browsers, sonst Diktat über die Tastatur ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let srOff = !SR || !!mem.state.set.kb, mic = null, fails = 0;
const canTalk = () => !srOff;
function endMic() { const m = mic; mic = null; if (m) { m.off(); drawMic(); m.end(m.alts || [], m.err); } }
/* Android liefert Zwischenstände teils mehrfach („I“, „I am“): nur den vollständigsten behalten */
const joinHeard = a => a.map(x => x.trim()).reduce((o, x) => { if (o.length && x.toLowerCase().startsWith(o[o.length - 1].toLowerCase())) o[o.length - 1] = x; else o.push(x); return o; }, []).join(' ');
function talk(on, end) {
  if (mic) { mic.stop(); return; } hush();
  if (srOff) { end([], 'off'); return; }
  let r; const T = {}; const arm = (k, ms, f) => { clearTimeout(T[k]); T[k] = setTimeout(f, ms); };
  try { r = new SR(); } catch { srOff = true; end([], 'off'); return; }
  r.lang = 'en-US'; r.interimResults = true; r.maxAlternatives = 4;
  const me = mic = { on, end, got: false, off: () => Object.values(T).forEach(clearTimeout), stop: () => { try { r.stop(); } catch {} arm('kill', 1500, () => { try { r.abort(); } catch {} if (mic === me) endMic(); }); } };
  const fail = e => { me.err = e; if (e === 'off' || e === 'deny') srOff = true; else if (++fails >= 2 && !me.got) { srOff = true; me.err = 'off'; } };
  r.onstart = () => { clearTimeout(T.start); arm('silent', 9000, () => { if (!me.got) { fail('silent'); diag.mik = 'nichts gehört'; } me.stop(); }); };
  r.onresult = e => { const all = [...e.results], txt = joinHeard(all.map(x => x[0].transcript)); if (!txt) return; me.got = true; fails = 0; diag.mik = 'ok'; clearTimeout(T.silent); me.on(txt, false);
    const l = all[all.length - 1]; me.alts = [...l].map(a => joinHeard([...all.slice(0, -1).map(x => x[0].transcript), a.transcript])); arm('pause', 1800, me.stop); };
  r.onerror = e => { if (e.error === 'aborted' && me.got) return; diag.mik = e.error; fail(e.error === 'not-allowed' ? 'deny' : ['service-not-allowed', 'audio-capture', 'language-not-supported'].includes(e.error) ? 'off' : e.error === 'no-speech' ? 'silent' : 'net'); };
  r.onend = () => { if (mic === me) { if (!me.got && !me.err) fail('silent'); endMic(); } };
  arm('start', 20000, () => { diag.mik = 'kein Start'; fail('off'); me.stop(); });
  try { r.start(); } catch (e) { diag.mik = String(e?.name); fail('off'); return endMic(); }
  drawMic();
}
const MICMSG = { deny: 'Das Mikrofon ist für diese Seite gesperrt. Du kannst es in den Einstellungen deines Browsers erlauben. Bis dahin hilft die Mikrofon-Taste deiner Tastatur.', off: 'Nimm hier das Mikrofon deiner Tastatur: ins Feld tippen, Mikrofon-Taste drücken, sprechen.', silent: 'Ich habe nichts gehört. Versuch es noch einmal.', net: 'Die Spracherkennung antwortet gerade nicht. Versuch es noch einmal.' };
/* Handy-Weg: Die Tastatur diktiert ins Feld, die App wertet den Text aus */
const KBHELP = `<details class="kb"><summary>So diktierst du am Handy auf Englisch</summary><ol><li>Tippe ins Feld, damit die Tastatur erscheint.</li><li>Stell die Tastatur auf Englisch: am iPhone über die Taste mit der Weltkugel, bei Android über die Weltkugel oder langes Drücken der Leertaste.</li><li>Drück die Mikrofon-Taste der Tastatur und sprich.</li></ol><p><b>Englisch fehlt?</b> iPhone: Einstellungen, Allgemein, Tastatur, Tastaturen, dort Englisch hinzufügen und die Diktierfunktion einschalten. Android: in den Einstellungen deiner Tastatur Englisch als Sprache und bei der Spracheingabe hinzufügen.</p><p>Tippt die Tastatur deutsche Wörter, steht sie noch auf Deutsch.</p></details>`;
let kbTimer = 0;
function kbInput(v) {
  clearTimeout(kbTimer); const x = S.q[S.i], it = item(x.id), h = bestHits(v, it, x.type === 'read'), l = $('#live');
  if (l) l.innerHTML = x.type === 'read' && v.trim() ? h.words.map(w => `<span class="${w.ok ? 'y' : ''}">${esc(w.w)}</span>`).join(' ') : '';
  if (h.score > .95) { const at = S.i; kbTimer = setTimeout(() => { if (S && S.i === at && !fb && ex.text === v) heard([v]); }, 900); }
}
function drawMic() { document.querySelectorAll('.mic').forEach(b => { b.classList.toggle('on', !!mic); b.setAttribute('aria-label', mic ? 'Aufnahme beenden' : 'Sprechen'); const t = b.querySelector('span'); if (t) t.textContent = mic ? 'Ich höre zu, tippe zum Beenden' : b.dataset.a === 'tmik' ? 'Mikrofon testen' : 'Tippen und sprechen'; }); }

/* ---------- Neue Einheiten aus dem Satzbaukasten ---------- */
const seenSents = () => new Set([...mem.gen.flatMap(u => u.sents), ...Object.values(mem.own.items)].map(s => strip(s.en)));
function makeUnit() {
  const n = mem.gen.length, [title, sub, tip, words, tpl] = C1[n % C1.length], round = n / C1.length | 0;
  mem.gen.push({ title: title + (round ? ' ' + (round + 1) : ''), sub, tip: tip.split('\n'), words: words.split('\n').map(l => { const [en, de] = l.split('='); return { en, de }; }), sents: pickSents(tpl, 10, seenSents()) }); save();
  return unitOf('c-' + (n + 1));
}
const tplOf = id => TPL[id] || C1[(id.slice(2) - 1) % C1.length][4];

/* ---------- Startseite ---------- */
const doneN = u => Math.min(5, mem.state.done[u.id] || 0);
const startIx = () => Math.max(0, BASE.findIndex(u => u.id === mem.state.start));
function current() { const us = units(); return us.slice(startIx()).find(u => doneN(u) < 5) || us[us.length - 1]; }
const LEVELS = { A1: 'Die Grundlagen', A2: 'Im Alltag zurechtkommen', B1: 'Frei erzählen', B2: 'Sicher und genau', Endlos: 'C1 und immer weiter' };
const endless = () => units().slice(startIx()).every(u => doneN(u) === 5);
let sub = '', open = null, view = 'lernen', msg = '', wait = '';
function bus(text) { const t = esc(text), fs = Math.min(15, 235 / Math.max(8, text.length)); return `<svg class="scene" viewBox="0 0 640 250" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Roter Doppeldeckerbus mit Ziel ${t}">
<defs><linearGradient id="red" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ec3a34"/><stop offset="1" stop-color="#c9181f"/></linearGradient><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff0b0"/><stop offset="1" stop-color="#ffd447"/></linearGradient></defs>
<circle cx="535" cy="62" r="30" fill="#ffd21f"/>
<path fill="#3c74d6" d="M-200 215V150h60v-30h50v45h40V95h12l6-24 6 24h12v70h50v-42h70v28h60v-60h34v74h60V60l4-20 14-22 14 22 4 20v105h50v-34h70v20h44v-50h60v44h50v-24h80v24h200v110z"/>
<path fill="#5e92ea" d="M480 215v-52h20v-46h34v46h24v-30h42v82zM-120 215v-34h90v-22h70v56z"/>
<path fill="#0a225c" d="M-400 212h1500v50H-400z"/><path stroke="#ffd21f" stroke-width="3" stroke-dasharray="34 26" d="M-400 236h1500"/>
<g class="bus"><path d="M112 214h330l14 8H100z" fill="#061640"/>
<path d="M120 62q0-16 16-16h276q22 0 26 20l8 74v58q0 8-8 8H128q-8 0-8-8z" fill="url(#red)"/><path d="M120 178h326v20q0 8-8 8H128q-8 0-8-8z" fill="#a51017"/>
<path d="M120 124h325" stroke="#fff" stroke-width="4"/>
${[0, 1, 2, 3, 4].map(i => `<rect x="${134 + i * 52}" y="62" width="44" height="34" rx="5" fill="url(#gl)"/>`).join('')}<path d="M396 62h18q8 0 10 9l4 25h-32z" fill="url(#gl)"/>
${[1, 2, 3, 4].map(i => `<rect x="${134 + i * 52}" y="136" width="44" height="32" rx="5" fill="url(#gl)"/>`).join('')}<path d="M396 136h45l1 32h-46z" fill="#d6ecff"/>
<rect x="132" y="134" width="40" height="70" rx="4" fill="#7e0b12"/><path d="M152 134v70" stroke="#c9181f" stroke-width="3"/>
<circle cx="208" cy="78" r="8" fill="#7a3f1d"/><path d="M196 96q12-20 24 0z" fill="#12409c"/><circle cx="312" cy="78" r="8" fill="#e9b48a"/><path d="M300 96q12-20 24 0z" fill="#c9181f"/><circle cx="416" cy="152" r="7" fill="#c98a5e"/><path d="M405 168q11-18 22 0z" fill="#12327a"/>
<rect x="180" y="101" width="248" height="20" rx="3" fill="#10131a"/><text x="304" y="116" text-anchor="middle" font-family="Hammersmith One,sans-serif" font-size="${fs}" fill="#ffd21f">${t}</text>
${[206, 384].map(x => `<circle cx="${x}" cy="204" r="20" fill="#10131a"/><circle cx="${x}" cy="204" r="9" fill="#c4cad6"/>`).join('')}<circle cx="440" cy="186" r="5" fill="#fff0b0"/></g></svg>`; }

function dayPlan() {
  const p = planDone(), n = Math.min(8, mistakes().length) + Math.min(12, due().length), t = thirdStep(), cur = current(), end = endless();
  const rows = [['r', 'review', 'Wiederholen', n ? plural(n, 'Karte ist', 'Karten sind') + ' heute dran' : allCards().length ? 'Nichts offen, dein Gedächtnis hat Pause' : 'Ab morgen, wenn du etwas gelernt hast', !n], ['l', 'cta', 'Neue Lektion', end ? 'Nächste Einheit der Endlos-Linie' : cur.title + ', Lektion ' + (doneN(cur) + 1), false], ['s', 'third', 'Hören und sprechen', t.name, false]];
  const ok = rows.filter(r => p[r[0]] || (r[0] === 'r' && r[4] && allCards().length)).length;
  return `<section class="plan"><h2>${ok === 3 ? 'Tagesplan geschafft' : 'Dein Tagesplan'}</h2>${rows.map(([k, a, b, c, off]) => { const d = p[k] || (k === 'r' && off && allCards().length); return `<button data-a="${a}" ${off ? 'disabled' : ''} class="${d ? 'did' : ''}"><span class="box">${d ? ic('check') : ''}</span><span><b>${b}</b><small>${esc(c)}</small></span></button>`; }).join('')}</section>`;
}
function tipHtml(u) { return u.tip.map(l => /^>/.test(l) ? (([a, b]) => `<p class="ex"><b lang="en">${esc(a.trim())}</b>${b ? ` <span>${esc(b.trim())}</span>` : ''}</p>`)(l.slice(1).split('=')) : `<p>${esc(l)}</p>`).join(''); }
function home() {
  const cur = current(), k = doneN(cur), end = endless(), m = mistakes().length, us = units(), t = today(), g = mem.state.set.goal;
  open ??= cur.id;
  const lv = Object.keys(LEVELS).map(L => { const list = us.filter(u => u.level === L), full = list.filter(u => doneN(u) === 5).length, here = cur.level === L;
    return `<details class="line ${L}" ${here || (L === 'Endlos' && end) ? 'open' : ''}><summary><b>${L}</b><span>${LEVELS[L]}</span><i>${L === 'Endlos' ? (list.length ? plural(list.length, 'Einheit', 'Einheiten') : 'nach B2') : full + ' von ' + list.length}</i></summary><ol>${list.map(u => { const d = doneN(u), o = open === u.id, isCur = u.id === cur.id && !end;
      return `<li class="${d === 5 ? 'full' : ''} ${isCur ? 'cur' : ''}"><button class="stop" data-a="open" data-v="${u.id}" aria-expanded="${o}"><span class="dot">${d === 5 ? ic('check') : ''}</span><span><b>${esc(u.title)}</b><small>${esc(u.sub)}</small></span><span class="pips" aria-label="${d} von 5 Lektionen">${[0, 1, 2, 3, 4].map(i => `<i class="${i < d ? 'f' : ''}"></i>`).join('')}</span></button>
      ${o ? `<div class="inside"><div class="lessons">${LESSONS.map((n, i) => `<button data-a="lesson" data-v="${u.id}" data-k="${i}" class="${i < d ? 'did' : i === d ? 'nxt' : ''}">${i < d ? ic('check') : ''}${n}</button>`).join('')}</div><div class="row"><button class="link" data-a="tip" data-v="${u.id}">Erklärung lesen</button>${true ? `<button class="link" data-a="fresh" data-v="${u.id}" ${wait ? 'disabled' : ''}>${wait === u.id ? '' : 'Neue Sätze zum Thema'}</button>` : ''}</div></div>` : ''}</li>`; }).join('')}
      ${L === 'Endlos' ? `<li class="more"><p>${true ? 'Hier entstehen auf Knopfdruck immer neue Einheiten auf C1-Niveau. Die Linie hat kein Ende.' : ''}</p>${true ? `<button class="btn" data-a="gen" ${wait ? 'disabled' : ''}>${wait === 'gen' ? 'Neue Einheit entsteht …' : 'Neue Einheit erzeugen'}</button>` : ''}</li>` : ''}</ol></details>`; }).join('');
  return `<header class="hero"><div class="wrap top"><h1>Next Stop English</h1><div class="figs"><span><b>${streak()}</b> ${streak() === 1 ? 'Tag' : 'Tage'} in Folge</span><span><b>${t}</b> von ${g} heute</span></div></div>${bus(end ? 'Endlos' : cur.title)}</header>
  <div class="cta"><div class="wrap"><div><b>${end ? 'Weiter auf der Endlos-Linie' : esc(cur.title)}</b><span>${end ? 'Die nächste Einheit wartet schon' : `Lektion ${k + 1} von 5: ${LESSONS[k]}`}</span></div>${end ? `<button class="btn" data-a="gen" ${wait ? 'disabled' : ''}>${wait === 'gen' ? 'Entsteht gerade …' : 'Nächste Einheit'}</button>` : `<button class="btn" data-a="lesson" data-v="${cur.id}" data-k="${k}">Losfahren</button>`}</div></div>
  <div class="wrap main">${msg ? `<p class="note" role="status">${esc(msg)}</p>` : ''}${dayPlan()}${lv}</div>`;
}

/* ---------- Üben ---------- */
function shelf(kind) {
  const [title, text, list] = { voc: ['Wortschatz', 'Je Thema zwölf Wörter, jedes in einem Satz.', PACKS], tale: ['Geschichten', 'Lesen, hören, verstehen.', TALES], snd: ['Aussprache', 'Die Laute, über die Deutschsprachige stolpern.', SAYS] }[kind];
  return `<div class="band"><div class="wrap"><button class="back" data-a="sub" data-v="">Zurück</button><h1>${title}</h1><p>${text}</p></div></div><div class="wrap main">${kind === 'voc' ? list.map(u => { const d = Math.min(4, doneN(u)); return `<section class="pack"><h2>${esc(u.title)} <small>${u.level}</small></h2><div class="lessons">${ROUNDS.map((n, i) => `<button data-a="pack" data-v="${u.id}" data-k="${i}" class="${i < d ? 'did' : i === d ? 'nxt' : ''}">${i < d ? ic('check') : ''}${n}</button>`).join('')}</div></section>`; }).join('') : `<div class="modes">${list.map(u => `<button data-a="${kind === 'tale' ? 'story' : 'sound'}" data-v="${u.id}"><b>${esc(u.title)}</b><span>${[u.level, doneN(u) ? 'erledigt' : ''].filter(Boolean).join(', ') || 'neu'}</span></button>`).join('')}</div>`}</div>`;
}
function practice() {
  if (sub) return shelf(sub);
  const m = mistakes(), d = due().length, n = allCards().length;
  const rows = [['fix', 'Fehler wiederholen', m.length ? plural(m.length, 'offener Fehler', 'offene Fehler') : 'Keine offenen Fehler', !m.length], ['due', 'Auffrischen', d ? plural(d, 'Karte ist', 'Karten sind') + ' heute fällig' : 'Heute ist nichts mehr fällig', !d], ['mix', 'Mix-Runde ohne Ende', n ? 'Quer durch alles, was du kennst, Schwaches zuerst' : 'Ab der ersten Lektion', !n], ['ears', 'Nur hören', 'Englisch verstehen und aufschreiben', !n || !canHear()], ['mouth', 'Nur sprechen', 'Laut übersetzen und nachsprechen', !n], ['pen', 'Nur schreiben', 'Vom Deutschen ins Englische', !n]];
  return `<div class="band"><div class="wrap"><h1>Üben</h1><p>Was du falsch hattest, kommt so lange wieder, bis es sitzt.</p></div></div><div class="wrap main"><div class="modes three">${[['voc', 'Wortschatz', PACKS.length * 12 + ' Wörter nach Themen'], ['tale', 'Geschichten', 'Lesen und Hörverstehen'], ['snd', 'Aussprache', 'th, w, r und andere Fallen']].map(x => `<button data-a="sub" data-v="${x[0]}"><b>${x[1]}</b><span>${x[2]}</span></button>`).join('')}</div><h2>Wiederholen und vertiefen</h2><div class="modes">${rows.map((r, i) => `<button data-a="${r[0]}" ${r[3] ? 'disabled' : ''} class="${i === 0 && m.length ? 'hot' : ''}"><b>${r[1]}</b><span>${r[2]}</span></button>`).join('')}</div>
  <h2>Deine offenen Fehler</h2>${m.length ? `<ul class="list">${m.slice(0, 40).map(c => { const it = item(c.id); return `<li><button class="ib" data-a="say" data-v="${esc(it.en)}" aria-label="Anhören">${ic('sound')}</button><div><b lang="en">${esc(it.en)}</b><span>${esc(it.de)}</span></div><i>noch ${c.m}×</i></li>`; }).join('')}</ul>` : '<p class="mut">Hier sammeln sich Sätze und Wörter, die du verwechselst. Im Moment ist alles richtig.</p>'}</div>`;
}

/* ---------- Dialoge und freies Schreiben ---------- */
const co = { mode: 'chat', sc: -1, step: 0, tries: 0, msgs: [], draft: '', essay: '', topic: 0, res: null, ...read(LS + '-coach') };
if (co.sc >= DLG.length) co.sc = -1;
let coWait = false, coErr = '';
const coSave = () => write(LS + '-coach', co);
function coach() {
  const tabs = `<div class="seg" role="group" aria-label="Art der Übung"><button data-a="cm" data-v="chat" aria-pressed="${co.mode === 'chat'}">Gespräch</button><button data-a="cm" data-v="write" aria-pressed="${co.mode === 'write'}">Schreiben</button></div>`;
  const head = `<div class="band"><div class="wrap"><h1>Frei sprechen und schreiben</h1><p>Was noch nicht sitzt, landet automatisch bei deinen Fehlern.</p>${tabs}</div></div>`;
  const err = coErr ? `<p class="note" role="alert">${esc(coErr)}</p>` : '';
  if (co.mode === 'write') { const ts = TOPICS[current().level], r = co.res;
    return head + `<div class="wrap main"><div class="topic"><h2>${esc(ts[co.topic % ts.length])}</h2><button class="link" data-a="topic">Anderes Thema</button></div>
    <label for="essay" class="mut">Schreib 3 bis 8 Sätze auf Englisch.</label><textarea id="essay" lang="en" rows="7" spellcheck="false">${esc(co.essay)}</textarea><div class="row"><button class="btn" data-a="essay" ${coWait ? 'disabled' : ''}>${coWait ? 'Text wird geprüft …' : 'Text prüfen'}</button></div><p class="mut">${mem.state.set.net !== false ? 'Zum Prüfen wird dein Text an den Dienst LanguageTool geschickt. Schreib also nichts Vertrauliches hinein.' : 'Die Online-Korrektur ist aus. Die App prüft nur mit ihren eigenen Regeln.'}</p>${err}
    ${r ? `<section class="res"><h2>${r.fixes.length ? 'So ist es richtig' : 'Keine Fehler gefunden'}</h2><p class="fixed" lang="en">${esc(r.text)}</p>${canHear() ? `<button class="link" data-a="say" data-v="${esc(r.text)}">Anhören</button>` : ''}${r.fixes.length ? `<h2>${plural(r.fixes.length, 'Verbesserung', 'Verbesserungen')}</h2><ul class="fixes">${r.fixes.map(f => `<li><del lang="en">${esc(f.wrong)}</del><b lang="en">${esc(f.right)}</b><span>${esc(f.why)}</span></li>`).join('')}</ul><p class="mut">Diese Sätze übst du jetzt unter „Fehler wiederholen“.</p>` : ''}<p class="mut">Die Prüfung findet Rechtschreib- und viele Grammatikfehler, aber nicht jeden unnatürlichen Ausdruck.</p></section>` : ''}</div>`; }
  if (co.sc < 0) return head + `<div class="wrap main"><h2>Such dir eine Situation aus</h2><div class="modes">${DLG.map((s, i) => `<button data-a="scene" data-v="${i}"><b>${s[0]}</b><span>${s[1]}</span></button>`).join('')}</div></div>`;
  const st = DLG[co.sc][2][co.step];
  return head + `<div class="wrap main chat"><div class="topic"><h2>${DLG[co.sc][0]}</h2><button class="link" data-a="leave">Gespräch beenden</button></div><div class="msgs" aria-live="polite">${co.msgs.map((m, i) => m.r === 'c' ? `<div class="m c"><p lang="en">${esc(m.t)}</p>${m.show ? `<p class="de">${esc(m.de)}</p>` : ''}<div>${canHear() ? `<button class="link" data-a="say" data-v="${esc(m.t)}">Anhören</button>` : ''}${m.show ? '' : `<button class="link" data-a="de" data-v="${i}">Übersetzen</button>`}</div></div>` : `<div class="m u"><p lang="en">${esc(m.t)}</p></div>${m.fix ? `<div class="corr"><span>${esc(m.fix.why)}</span><b lang="en">${esc(m.fix.right)}</b></div>` : ''}`).join('')}</div>
  ${st ? `<p class="task"><b>Du bist dran:</b> ${esc(st[2])}</p>${err}<div class="say"><textarea id="draft" rows="2" lang="en" spellcheck="false" aria-label="Deine Antwort auf Englisch" placeholder="Antworte auf Englisch">${esc(co.draft)}</textarea><button class="mic ib big" data-a="cmic" aria-label="Sprechen">${ic('mic')}</button><button class="btn" data-a="send">Senden</button></div><p class="mut" id="cmsg"></p><button class="link" data-a="reveal">Lösung zeigen</button>${canTalk() ? '' : KBHELP}` : `<p class="task"><b>Gespräch geschafft!</b></p><div class="row"><button class="btn" data-a="scene" data-v="${(co.sc + 1) % DLG.length}">Weiter: ${DLG[(co.sc + 1) % DLG.length][0]}</button><button class="link" data-a="scene" data-v="${co.sc}">Noch einmal</button></div>`}</div>`;
}
function botSays() { const st = DLG[co.sc][2][co.step]; if (st) { co.msgs.push({ r: 'c', t: st[0], de: st[1] }); if (mem.state.set.auto) speak(st[0]); } coSave(); render(); if (co.step) $('.say, .task')?.scrollIntoView({ block: 'center' }); }
function answer(text, giveUp) {
  const st = DLG[co.sc][2][co.step], models = st[3].split('|'), n = norm(text || '');
  const exact = !giveUp && models.some(m => compare(text, m) !== 'no'), near = models.map(m => ({ m, s: hits(text || '', m).score })).sort((a, b) => b.s - a.s)[0].m;
  const got = exact || (!giveUp && n.length >= Math.min(3, norm(models[models.length - 1]).length) && st[5].split(',').every(g => g.split('/').some(k => n.includes(norm(k)[0]))));
  if (!got && !giveUp && !co.tries) { co.tries = 1; coErr = `Das passt noch nicht ganz. Fang so an: „${models[0].split(' ').slice(0, 3).join(' ')} …“`; coSave(); return render(); }
  coErr = ''; co.draft = ''; co.tries = 0;
  co.msgs.push({ r: 'u', t: text || '…', fix: exact ? null : { right: got ? near : models[0], why: got ? 'Das Wichtigste ist drin. Vergleiche mit:' : 'So sagst du es:' } });
  const msg = co.msgs[co.msgs.length - 1]; if (!exact && text) checkReply(msg);
  if (got) tick(); else addOwn(models[0], st[4], '');
  co.step++; if (!DLG[co.sc][2][co.step]) mark('s'); botSays();
}
const KINDS = { TYPOS: 'Rechtschreibung', GRAMMAR: 'Grammatik', PUNCTUATION: 'Zeichensetzung', CASING: 'Groß- und Kleinschreibung', CONFUSED_WORDS: 'Verwechseltes Wort', FALSE_FRIENDS: 'Falscher Freund', COLLOCATIONS: 'Feste Wortverbindung', STYLE: 'Stil', REDUNDANCY: 'Überflüssiges Wort', TYPOGRAPHY: 'Schreibweise' };
/* Korrekturen von hinten nach vorne einsetzen; from..to begrenzt auf einen Satz */
function apply(text, ms, from = 0, to = text.length) { let t = text.slice(from, to); for (const m of [...ms].sort((a, b) => b.offset - a.offset)) if (m.offset >= from && m.offset + m.length <= to) t = t.slice(0, m.offset - from) + m.replacements[0].value + t.slice(m.offset - from + m.length); return t; }
/* Bei mehreren Wörtern den Vorschlag nehmen, der am meisten vom Original behält: „two dog“ wird „two dogs“, nicht „to dog“ */
function pickFix(was, opts) { if (!/ /.test(was)) return opts[0]; const pre = o => { let i = 0; while (i < was.length && was[i] === o[i]) i++; return i; }; return opts.slice(0, 5).sort((a, b) => pre(b) - pre(a))[0]; }
async function online(text) {
  const ask = () => fetch('https://api.languagetool.org/v2/check', { method: 'POST', body: new URLSearchParams({ text, language: 'en-GB', motherTongue: 'de' }), signal: AbortSignal.timeout?.(9000) });
  const res = await ask().catch(ask); /* einmal neu versuchen, wenn die Verbindung hängt */
  if (!res.ok) throw { status: res.status };
  return (await res.json()).matches.filter(m => m.replacements?.length && Number.isInteger(m.offset)).map(m => ({ offset: m.offset, length: m.length, replacements: [{ value: pickFix(text.substr(m.offset, m.length), m.replacements.map(r => String(r.value))) }], why: m.rule?.category?.id === 'TYPOS' ? 'Rechtschreibung: Dieses Wort ist falsch geschrieben.' : (KINDS[m.rule?.category?.id] || 'Hinweis') + ': ' + String(m.message || '') }));
}
/* Eigene Regeln haben Vorrang, weil sie auf Deutsch erklären */
async function correct(text) {
  const own = localCheck(text); let net = [], err = null;
  if (mem.state.set.net !== false) try { net = await online(text); } catch (e) { err = e || {}; }
  return { ms: [...own, ...net.filter(m => !own.some(o => overlap(o, m)))].sort((a, b) => a.offset - b.offset), err };
}
function keep(text, ms) { /* je fehlerhaftem Satz eine Übungskarte */
  let n = 0; for (const p of text.matchAll(/[^.!?\n]+[.!?]*/g)) { const lead = p[0].length - p[0].trimStart().length, a = p.index + lead, b = p.index + p[0].trimEnd().length, inside = ms.filter(m => m.offset >= a && m.offset + m.length <= b); if (inside.length && n++ < 6) addOwn(apply(text, ms, a, b), text.slice(a, b), inside[0].why, true); }
}
async function checkEssay() {
  const text = co.essay.trim().slice(0, 5000); if (text.split(/\s+/).length < 3) { coErr = 'Schreib bitte mindestens einen ganzen Satz.'; return render(); }
  coWait = true; coErr = ''; render();
  const { ms, err } = await correct(text);
  co.res = { text: apply(text, ms), fixes: ms.slice(0, 15).map(m => ({ wrong: text.slice(m.offset, m.offset + m.length), right: m.replacements[0].value, why: m.why })) };
  keep(text, ms); for (let i = 0; i < 3; i++) tick();
  if (err) coErr = (err.status === 429 ? 'Der Prüfdienst ist gerade ausgelastet.' : 'Der Prüfdienst ist gerade nicht erreichbar.') + ' Die App hat nur mit ihren eigenen Regeln geprüft und kann Fehler übersehen haben.';
  coWait = false; coSave(); if (view === 'coach' && !S) render();
}
async function checkReply(msg) {
  const { ms } = await correct(msg.t); const real = ms.filter(m => m.why !== RULES[RULES.length - 1][2] && !/^(Zeichensetzung|Groß|Schreibweise|Stil)/.test(m.why)); if (!real.length) return;
  msg.fix = { right: apply(msg.t, ms), why: real.slice(0, 3).map(m => m.why).join(' ') }; keep(msg.t, real); coSave(); if (view === 'coach' && !S && co.msgs.includes(msg)) render();
}

/* ---------- Fortschritt ---------- */
function selfTest() {
  const ton = { yes: 'Vorlesen funktioniert.', ask: 'Hast du die Stimme gehört?', no: 'Die Aufnahme ist abgespielt worden, der Ton kommt aber nicht aus dem Lautsprecher. Drück die Lauter-Taste, während die Stimme spricht: Android hat eine eigene Medienlautstärke. Schau auch, ob Kopfhörer, Auto oder Box über Bluetooth verbunden sind und ob ein Stumm- oder Nicht-stören-Modus an ist.', fail: 'Die Aufnahme ließ sich nicht abspielen. Prüfe die Internetverbindung, schließ die App und öffne sie neu.' }[diag.heard] || '';
  const mi = !diag.micr ? '' : diag.micr === 'yes' ? 'Mikrofon funktioniert. Verstanden: ' + diag.said : diag.micr === 'none' ? 'Dieser Browser hat keine Spracherkennung. Nimm Chrome oder Safari, oder das Mikrofon der Tastatur.' : MICMSG[diag.micr] || MICMSG.net;
  const tx = { '': '', wait: 'Wird geprüft …', yes: 'Textprüfung funktioniert.' }[diag.text] ?? 'Die Textprüfung ist gerade nicht erreichbar (' + diag.text + '). Prüfe die Internetverbindung und schalte einen Werbeblocker für diese Seite aus.';
  const inf = [/iPhone|iPad/.test(navigator.userAgent) ? 'iPhone' : /Android/.test(navigator.userAgent) ? 'Android' : 'Computer', /CriOS|Chrome/.test(navigator.userAgent) ? (/SamsungBrowser/.test(navigator.userAgent) ? 'Samsung Internet' : 'Chrome') : /Firefox|FxiOS/.test(navigator.userAgent) ? 'Firefox' : 'Safari', matchMedia('(display-mode: standalone)').matches || navigator.standalone ? 'vom Startbildschirm' : 'im Browser', 'Version 5', 'Gerätestimmen: ' + (hasTTS ? speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)).length : 'keine'), 'Spracherkennung: ' + (SR ? 'vorhanden' : 'fehlt'), diag.ton && 'Ton: ' + diag.ton, diag.mik && 'Mikrofon: ' + diag.mik].filter(Boolean).join(', ');
  return `<h2 id="test">Ton und Mikrofon testen</h2><div class="tests"><div><button class="btn alt" data-a="tton">Vorlesen testen</button>${ton ? `<p role="status">${esc(ton)}</p>` : ''}${diag.heard === 'ask' ? '<div class="row"><button class="btn" data-a="tyes">Ja</button><button class="btn" data-a="tno">Nein</button></div>' : ''}</div>
  <div><button class="btn alt mic" data-a="tmik"><span>Mikrofon testen</span></button><p class="mut">Tippe und sage: „Good morning“.</p><p id="tsaid" lang="en"></p>${mi ? `<p role="status">${esc(mi)}</p>` : ''}</div><div><button class="btn alt" data-a="ttext">Textprüfung testen</button>${tx ? `<p role="status">${esc(tx)}</p>` : ''}</div></div><p class="mut">${esc(inf)}</p>`;
}
function weakUnits() { return units().map(u => [u, Object.values(mem.cards[u.id] || {}).reduce((a, c) => a + (c.w || 0), 0)]).filter(x => x[1] > 1).sort((a, b) => b[1] - a[1]).slice(0, 3); }
function progress() {
  const cs = allCards(), safe = cs.filter(c => c.b >= 3 && !c.m).length, d = dayNo(), week = [...Array(7).keys()].map(i => d - 6 + i), g = mem.state.set.goal, max = Math.max(g, ...week.map(x => mem.state.days[x] || 0));
  const s = mem.state.set;
  return `<div class="band"><div class="wrap"><h1>Fortschritt</h1><div class="nums"><span><b>${streak()}</b>${streak() === 1 ? 'Tag' : 'Tage'} in Folge</span><span><b>${cs.length}</b>Karten kennengelernt</span><span><b>${safe}</b>an mehreren Tagen gekonnt</span></div></div></div><div class="wrap main">
  <h2>Richtige Antworten in den letzten 7 Tagen</h2><div class="week">${week.map(x => { const v = mem.state.days[x] || 0; return `<div><i>${v}</i><span class="${v >= g ? 'hit' : ''}" style="height:${Math.max(2, v / max * 120)}px"></span><small>${new Date(x * 864e5).toLocaleDateString('de-AT', { weekday: 'short', timeZone: 'UTC' })}</small></div>`; }).join('')}</div>
  <h2>Deine Linie</h2><div class="lv">${Object.keys(LEVELS).slice(0, 4).map(L => { const us = BASE.filter(u => u.level === L), p = us.reduce((a, u) => a + doneN(u), 0) / us.length / 5 * 100; return `<div class="${L}"><b>${L}</b><span><i style="width:${p}%"></i></span><em>${Math.round(p)} %</em></div>`; }).join('')}</div>
  ${weakUnits().length ? `<h2>Hier hakt es noch</h2><p>Am häufigsten falsch lagst du bei diesen Themen. Ein Tipp startet acht neue Sätze dazu.</p><div class="modes">${weakUnits().map(([u, n]) => `<button data-a="weak" data-v="${u.id}"><b>${esc(u.title)}</b><span>${esc(u.sub)}, ${plural(n, 'Fehler', 'Fehler')}</span></button>`).join('')}</div>` : ''}
  ${selfTest()}<h2>Einstellungen</h2><div class="sets"><label for="goal">Tagesziel<select id="goal">${[15, 30, 50, 80].map(v => `<option value="${v}" ${v === g ? 'selected' : ''}>${v} richtige Antworten</option>`).join('')}</select></label>
  <label for="start">Einstieg<select id="start">${BASE.filter((u, i) => i % 8 === 0).map(u => `<option value="${u.id}" ${u.id === mem.state.start ? 'selected' : ''}>${u.level}</option>`).join('')}</select></label>
  <label for="speak"><input type="checkbox" id="speak" ${s.speak ? 'checked' : ''}>Sprechübungen in Lektionen</label><label for="auto"><input type="checkbox" id="auto" ${s.auto ? 'checked' : ''}>Englisch automatisch vorlesen</label><label for="net"><input type="checkbox" id="net" ${s.net !== false ? 'checked' : ''}>Online-Korrektur mit LanguageTool (Texte und Gespräche)</label><label for="kb"><input type="checkbox" id="kb" ${s.kb ? 'checked' : ''}>Mikrofon der Tastatur statt des Mikrofon-Knopfs</label></div><h2>Sicherung</h2><p>Dein Fortschritt liegt nur auf diesem Gerät, ganz ohne Konto. Speichere ab und zu eine Sicherung. Damit ziehst du auch auf ein anderes Gerät um.</p><div class="row"><button class="btn" data-a="backup">Sicherung speichern</button><label class="btn alt" for="restore">Sicherung laden<input type="file" id="restore" accept=".json,application/json"></label></div>${saveMsg ? `<p class="note" role="status">${esc(saveMsg)}</p>` : ''}<p class="mut">Spracherkennung und Vorlesen übernimmt dein Browser. Je nach Browser wird die Aufnahme dafür an dessen Hersteller geschickt.</p></div>`;
}
const welcome = () => `<header class="hero">${'<div class="wrap top"><h1>Next Stop English</h1></div>'}${bus('Willkommen')}</header><div class="wrap main"><h2>Wo möchtest du einsteigen?</h2><p>Du kannst das später jederzeit ändern. Alle Einheiten sind offen.</p><div class="modes">${[['a1-1', 'Ganz am Anfang', 'Ich kann kaum Englisch'], ['a2-1', 'Einfaches geht', 'Ich kann mich vorstellen und einkaufen'], ['b1-1', 'Ich komme zurecht', 'Ich erzähle von gestern und von Plänen'], ['b2-1', 'Schon recht gut', 'Ich will sicherer und genauer werden']].map(x => `<button data-a="begin" data-v="${x[0]}"><b>${x[1]}</b><span>${x[2]}</span></button>`).join('')}</div></div>`;

function render() {
  if (S) return drawEx();
  document.body.className = ''; foot.innerHTML = '';
  if (!ready) { app.innerHTML = `<header class="hero"><div class="wrap top"><h1>Next Stop English</h1></div>${bus('Einsteigen')}</header><p class="wrap main" role="status">Dein Fortschritt wird geladen …</p>`; nav.hidden = true; return; }
  if (!mem.state.start) { nav.hidden = true; app.innerHTML = welcome(); return; }
  const a = document.activeElement, fid = a?.id, pos = fid && 'selectionStart' in a ? a.selectionStart : null;
  nav.hidden = false; nav.innerHTML = [['lernen', 'path', 'Lernen'], ['ueben', 'redo', 'Üben'], ['coach', 'chat', 'Sprechen'], ['fortschritt', 'bars', 'Fortschritt']].map(n => `<a href="#${n[0]}" ${view === n[0] ? 'aria-current="page"' : ''}>${ic(n[1])}${n[2]}</a>`).join('');
  app.innerHTML = { lernen: home, ueben: practice, coach, fortschritt: progress }[view]();
  if (fid && $('#' + fid)) { const e = $('#' + fid); e.focus({ preventScroll: true }); if (pos !== null) try { e.setSelectionRange(pos, pos); } catch {} }
}

/* ---------- Lektion ---------- */
let S = null, fb = null, wasView = '';
function begin(q, title, o = {}) {
  if (!mem.state.set.speak && o.mode !== 'mouth') q = q.map(x => x.type === 'say' ? { ...x, type: 'type' } : x.type === 'read' ? { ...x, type: 'bank' } : x);
  if (!canHear()) q = q.filter(x => x.type !== 'hear').map(x => /^listen/.test(x.type) ? { ...x, type: 'type' } : x);
  S = { q, i: 0, title, ok: 0, total: q.length, miss: [], extra: {}, ...o }; fb = null; msg = ''; wasView = view; next(true);
}
function sess() { write(LSS, S && !S.end ? { ...S, t: Date.now() } : null); }
function next(first) {
  hush(); if (mic) { const m = mic; m.end = () => {}; m.on = () => {}; m.stop(); mic = null; } fb = null; if (!first) S.i++; ex = {};
  if (S.i >= S.q.length) { if (S.endless) { S.q.push(...pickMix(10)); } if (S.i >= S.q.length) return finish(); }
  while (S.i < S.q.length && !item(S.q[S.i].id)) S.i++; if (S.i >= S.q.length) return finish();
  sess(); drawEx(); scrollTo(0, 0);
  const x = S.q[S.i], it = item(x.id); preload(S.q.slice(S.i, S.i + 6).flatMap(y => { const z = item(y.id); return z?.quiz && !z.en ? z.sents.map(q => q.en) : z?.en ? [z.en] : []; })); if (/^(listen|hear)/.test(x.type) || (x.type === 'intro' && mem.state.set.auto)) speak(it.en);
}
const planDone = () => { const p = mem.state.plan; return p?.d === dayNo() ? p : { d: dayNo() }; };
function mark(k) { mem.state.plan = { ...planDone(), [k]: 1 }; save(); }
function thirdStep() { const d = dayNo(), t = TALES.find(u => !doneN(u)) || TALES[d % TALES.length], p = SAYS.find(u => !doneN(u)) || SAYS[d % SAYS.length];
  return [{ id: t.id, name: 'Geschichte: ' + t.title }, { id: p.id, name: 'Aussprache: ' + p.title }, { id: 'dlg', name: 'Ein Gespräch führen' }][d % 3]; }
function finish() {
  if (S.step) mark(S.step); else if (S.unit && !S.unit.startsWith('v-')) mark('l');
  const u = S.unit; if (u) { mem.state.done[u] = Math.max(mem.state.done[u] || 0, Math.min(5, S.k + 1)); save('state'); if (!/^(v|st|p)-/.test(u)) open = null; }
  S.end = true; sess(); drawEx(); scrollTo(0, 0);
}
let ex = {};
const ASK = { intro: 'Neues Wort', pick: 'Wie heißt das auf Englisch?', pickde: 'Was bedeutet das?', typew: 'Schreib es auf Englisch', match: 'Finde die Paare', bank: 'Bau den Satz auf Englisch', gap: 'Was fehlt?', listenbank: 'Was hörst du?', listen: 'Schreib, was du hörst', type: 'Übersetze ins Englische', read: 'Lies laut vor', say: 'Sag es auf Englisch', tip: 'So funktioniert es', tale: 'Lies und hör zu', quiz: 'Was stimmt?', hear: 'Welches Wort hörst du?' };
function pool(id) { const u = unitOf(id.split(':')[0]); if (u) return u; const ex = Object.values(S?.extra || {}); return { words: BASE[0].words, sents: ex.length > 3 ? ex.map(s => sentence(s.en, [], s.de)) : BASE[4].sents }; }
function setup(x, it) {
  if (ex.ready) return; ex.ready = true;
  if (x.type === 'quiz' || x.type === 'hear') ex.opts = shuffle(it.opts);
  if (x.type === 'pick' || x.type === 'pickde') { const f = x.type === 'pick' ? 'en' : 'de', o = pool(x.id).words.filter(w => w.de !== it.de && w.en !== it.en); ex.opts = shuffle([it[f], ...shuffle(o).slice(0, 3).map(w => w[f])]); }
  if (x.type === 'gap') { if (!it.gap.length) return void (x.type = 'bank', ex.ready = false, setup(x, it)); const all = [...new Set(pool(x.id).sents.flatMap(s => s.gap.length === it.gap.length ? s.gap.join(' … ') : []))]; const a = it.gap.join(' … ');
    let others = all.filter(o => norm(o).join() !== norm(a).join() && judge(fill(it, o), it) === 'no'); if (others.length < 2 && it.gap.length > 1) { x.type = 'bank'; ex.ready = false; return setup(x, it); }
    if (others.length < 2) others = others.concat(['is', 'to', 'have', 'did', 'for'].filter(o => o !== a && !others.includes(o) && judge(fill(it, o), it) === 'no')); ex.opts = shuffle([a, ...shuffle(others).slice(0, 3)]); }
  if (/bank$/.test(x.type)) { const t = tokens(it.en), low = t.map(w => w.toLowerCase()); const d = shuffle([...new Set(pool(x.id).sents.flatMap(s => tokens(s.en)))]).filter(w => !low.includes(w.toLowerCase())).slice(0, t.length > 7 ? 2 : 3); ex.bank = shuffle([...t, ...d]); ex.used = []; }
  if (x.type === 'match') { ex.l = shuffle(x.ids); ex.r = shuffle(x.ids); ex.hit = []; ex.bad = {}; }
}
const fill = (it, v) => { const p = v.split(' … '); let n = 0; return it.raw.replace(/\[.+?\]/g, () => p[n++] ?? ''); };
const soundBtns = en => canHear() ? `<div class="snd"><button class="ib big" data-a="say" data-v="${esc(en)}" aria-label="Anhören">${ic('sound')}</button><button class="slow" data-a="slow" data-v="${esc(en)}">Langsam</button></div>` : '';
function drawEx() {
  nav.hidden = true; document.body.className = 'inlesson';
  if (S.end) return drawEnd();
  const x = S.q[S.i], it = item(x.id); setup(x, it); const ty = x.type, off = fb ? 'disabled' : '';
  const donePart = S.endless ? 0 : Math.min(100, S.i / S.q.length * 100);
  let h = '';
  if (ty === 'tip') h = `<div class="tip"><h2>${esc(it.title)}</h2>${tipHtml(it)}</div>`;
  else if (ty === 'tale') h = `<div class="tip"><h2>${esc(it.title)}</h2>${canHear() ? '<button class="btn alt" data-a="tale">Ganze Geschichte anhören</button>' : ''}<p class="mut">Tippe auf einen Satz, um ihn zu hören und die Übersetzung zu sehen.</p>${it.sents.map((q, i) => `<button class="ln" data-a="line" data-v="${i}"><span lang="en">${esc(q.en)}</span>${ex.shown?.includes(i) ? `<small>${esc(q.de)}</small>` : ''}</button>`).join('')}</div>`;
  else if (ty === 'intro') h = `<div class="new">${soundBtns(it.en)}<p class="bigw" lang="en">${esc(it.en)}</p><p class="de">${esc(it.de)}</p>${it.ex ? `<p class="ex" lang="en">${esc(strip(it.ex))}</p>` : ''}<p class="mut">Hör zu und sprich es laut nach.</p></div>`;
  else if (ty === 'match') h = `<div class="match">${['l', 'r'].map(s => `<div>${ex[s].map(id => `<button data-a="pair" data-s="${s}" data-v="${id}" class="${ex.hit.includes(id) ? 'gone' : ex.sel === s + id ? 'sel' : ''}" ${ex.hit.includes(id) ? 'disabled' : ''} ${s === 'l' ? 'lang="en"' : ''}>${esc(item(id)[s === 'l' ? 'en' : 'de'])}</button>`).join('')}</div>`).join('')}</div>`;
  else {
    const showEn = ty === 'pickde' || ty === 'read';
    h = /^(listen|hear)/.test(ty) ? `<div class="prompt">${soundBtns(it.en)}</div>` : ty === 'pickde' ? `<div class="prompt">${soundBtns(it.en)}<p class="bigw" lang="en">${esc(it.en)}</p></div>` : ty === 'read' ? `<div class="prompt">${soundBtns(it.en)}<p class="bigs" lang="en">${ex.heard ? hits(ex.heard, it.en).words.map(w => `<span class="${w.ok ? 'y' : 'n'}">${esc(w.w)}</span>`).join(' ') : esc(it.en)}</p><p class="de">${esc(it.de)}</p></div>` : `<div class="prompt"><p class="bigs">${esc(it.de)}</p></div>`;
    if (ty === 'gap') { const v = ex.pick; let n = 0; const p = v?.split(' … '); h += `<p class="gapline" lang="en">${it.raw.split(/(\[.+?\])/).map(s => s[0] === '[' ? `<u>${p ? esc(p[n++]) : '&nbsp;'}</u>` : esc(s)).join('')}</p>`; }
    if (ex.opts) h += `<div class="opts">${ex.opts.map((o, i) => `<button data-a="opt" data-v="${i}" ${off} class="${ex.pick === o ? 'sel' : ''}" ${ty !== 'pickde' ? 'lang="en"' : ''}>${esc(o)}</button>`).join('')}</div>`;
    if (ex.bank) h += `<div class="built" lang="en" aria-label="Dein Satz">${ex.used.map((b, i) => `<button data-a="un" data-v="${i}" ${off}>${esc(ex.bank[b])}</button>`).join('')}</div><div class="bank" lang="en">${ex.bank.map((w, i) => `<button data-a="tok" data-v="${i}" ${ex.used.includes(i) || fb ? 'disabled' : ''} class="${ex.used.includes(i) ? 'gone' : ''}">${esc(w)}</button>`).join('')}</div>`;
    if (/^(type|typew|listen)$/.test(ty)) h += `<textarea id="ans" rows="${ty === 'typew' ? 1 : 3}" lang="en" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="Deine Antwort auf Englisch" placeholder="Auf Englisch schreiben" ${fb ? 'readonly' : ''}>${esc(ex.text || '')}</textarea>`;
    if (/^(read|say)$/.test(ty)) h += canTalk() ? `<button class="mic" data-a="mic" ${off}>${ic('mic')}<span>Tippen und sprechen</span></button><p class="heard" id="heard" lang="en" aria-live="polite">${esc(ex.heard || '')}</p><p class="mut" id="mmsg">${esc(ex.mmsg || '')}</p>${fb ? '' : '<button class="link" data-a="kb">Klappt nicht? Mikrofon der Tastatur nehmen</button>'}`
      : `<div class="kbd">${ic('mic')}<textarea id="ans" rows="2" lang="en" autocapitalize="off" autocomplete="off" spellcheck="false" aria-label="Gesprochener Satz" placeholder="Hier tippen, dann Mikrofon der Tastatur" ${fb ? 'readonly' : ''}>${esc(ex.text || '')}</textarea></div><p class="heard" id="live" lang="en"></p>${ex.mmsg ? `<p class="mut" role="status">${esc(ex.mmsg)}</p>` : ''}${KBHELP}`;
  }
  app.innerHTML = `<div class="ls"><div class="lh"><button class="ib" data-a="quit" aria-label="Lektion verlassen">${ic('x')}</button>${S.endless ? `<b>${S.ok} richtig</b>` : `<div class="track" role="progressbar" aria-label="Fortschritt der Lektion" aria-valuenow="${Math.round(donePart)}"><i style="width:${donePart}%"></i></div>`}</div>
  <div class="card"><p class="ask">${x.retry ? '<em>Noch einmal</em>' : x.review ? '<em>Wiederholung</em>' : ''}${it.mend && /^(type|say|bank)$/.test(ty) ? 'Verbessere den Satz' : ASK[ty]}</p>${h}</div></div>`;
  drawFoot(x, it); if (!fb && /^(type|typew|listen)$/.test(ty) && matchMedia('(pointer:fine)').matches) { const a = $('#ans'); a.focus(); a.setSelectionRange(a.value.length, a.value.length); }
}
const hasAns = x => x.type === 'gap' || /^(pick|quiz|hear)/.test(x.type) ? ex.pick : /bank$/.test(x.type) ? ex.used.length : (ex.text || '').trim();
function drawFoot(x, it) {
  const ty = x.type;
  if (fb) { const h = !fb.ok && fb.given && it.kind === 's' ? bestHits(fb.given, it, /^(listen|read)/.test(ty)) : null, sol = h ? h.t : it.en;
    foot.innerHTML = `<div class="fb ${fb.ok ? 'yes' : 'no'}" role="status"><div class="wrap"><b class="t">${fb.ok ? (fb.typo ? 'Fast perfekt, achte auf die Schreibweise' : fb.over ? 'Als richtig gezählt' : ['Richtig!', 'Genau so!', 'Sehr gut!'][S.i % 3]) : 'Noch nicht ganz'}</b>
    ${ty === 'match' ? '' : `<p class="sol" lang="en">${h && ty !== 'gap' ? h.words.map(w => w.ok ? esc(w.w) : `<mark>${esc(w.w)}</mark>`).join(' ') : esc(sol)}</p><p>${esc(it.de)}</p>`}${it.why && !fb.ok ? `<p>${esc(it.why)}</p>` : ''}${fb.diag ? `<p class="why">${esc(fb.diag)}</p>` : ''}${fb.ok ? '' : '<p class="sm">Kommt gleich noch einmal.</p>'}${fb.why ? `<p class="why">${esc(fb.why)}</p>` : ''}
    <div class="row">${ty !== 'match' && canHear() ? `<button class="link" data-a="say" data-v="${esc(sol)}">Anhören</button>` : ''}${!fb.ok && !fb.why && ty !== 'match' && unitOf(x.id.split(':')[0])?.tip.length ? `<button class="link" data-a="why" ${fb.wait ? 'disabled' : ''}>Warum?</button>` : ''}${!fb.ok && /^(type|typew|say|bank)$/.test(ty) && fb.given && !fb.judged ? `<button class="link" data-a="also" ${fb.wait ? 'disabled' : ''}>Trotzdem als richtig zählen</button>` : ''}<button class="btn" data-a="next" id="go">Weiter</button></div></div></div>`;
    $('#go').focus({ preventScroll: true }); return; }
  const talkEx = /^(read|say)$/.test(ty); let b = '';
  if (/^(tip|intro|tale)$/.test(ty)) b = '<button class="btn" data-a="next" id="go">Weiter</button>';
  else if (ty === 'match') b = '';
  else if (talkEx) b = `<button class="link" data-a="mute">Kann gerade nicht sprechen</button>${canTalk() ? '' : `<button class="btn" data-a="check" id="go" ${hasAns(x) ? '' : 'disabled'}>Prüfen</button>`}`;
  else b = `<button class="link" data-a="idk">Weiß ich nicht</button><button class="btn" data-a="check" id="go" ${hasAns(x) ? '' : 'disabled'}>Prüfen</button>`;
  foot.innerHTML = b ? `<div class="fb"><div class="wrap row">${b}</div></div>` : '';
  if (ty === 'tip' || ty === 'intro') $('#go').focus({ preventScroll: true });
}
function result(ok, given, o = {}) {
  if (fb) return; const x = S.q[S.i], before = card(x.id) ? clone(card(x.id)) : null; fb = { ok, given, before, ...o }; if (!ok && given && item(x.id).kind === 's') fb.diag = diagnose(given, bestHits(given, item(x.id), /^(listen|read)/.test(x.type)).t);
  if (ok) { S.ok++; tick(); if (item(x.id).kind === 'q') {} else if (!x.retry && x.type !== 'match') good(x.id); else if (x.retry && x.type !== 'match') { const c = card(x.id); if (c) { c.s = Date.now(); setCard(x.id, c); } } }
  else { const [u, k] = x.id.split(':'); if (u === 'own' && !mem.own.items[k] && S.extra[k]) { mem.own.items[k] = S.extra[k]; save('own'); }
    if (x.type !== 'match' && item(x.id).kind !== 'q') bad(x.id, x.type); if (!S.miss.includes(x.id)) S.miss.push(x.id); const n = S.i + 4; if (!x.retry && S.q.length > n) S.q.push({ ...x, retry: true }); S.q.splice(Math.min(n, S.q.length), 0, { ...x, retry: true }); }
  /* Neu laden nach der Antwort darf sie nicht doppelt zählen */
  write(LSS, { ...S, i: S.i + 1, t: Date.now() }); hush(); drawEx();
  if (ok && mem.state.set.auto && !/^(listen|read|match|pickde|quiz|hear)/.test(x.type)) speak(item(x.id).en);
}
function check() {
  const x = S.q[S.i], it = item(x.id); if (fb || !hasAns(x)) return;
  if (/^(read|say)$/.test(x.type)) { clearTimeout(kbTimer); return heard([ex.text]); }
  if (/^(pick|quiz|hear)$/.test(x.type)) return result(ex.pick === it.en, ex.pick); if (x.type === 'pickde') return result(ex.pick === it.de, '');
  if (x.type === 'gap') return result(ex.pick === it.gap.join(' … '), fill(it, ex.pick));
  const g = ex.bank ? ex.used.map(i => ex.bank[i]).join(' ') : ex.text, r = judge(g, it, /^listen/.test(x.type)); result(r !== 'no', g, { typo: r === 'typo' && !ex.bank });
}
function heard(alts, err) {
  const x = S?.q[S.i]; if (!x || fb || !/^(read|say)$/.test(x.type)) return; const it = item(x.id);
  const c = [...alts, ex.heard || ''].filter(Boolean).map(a => ({ a, h: bestHits(a, it, x.type === 'read') })).sort((p, q) => q.h.score - p.h.score)[0];
  if (!c) { ex.mmsg = MICMSG[err] || MICMSG.silent; return drawEx(); }
  ex.text = ''; ex.heard = c.a; ex.try = (ex.try || 0) + 1; const need = x.type === 'read' ? .8 : .9;
  if (c.h.score >= need) return result(true, c.a);
  if (ex.try < 3) { ex.mmsg = x.type === 'read' ? `Die markierten Wörter habe ich nicht verstanden. Noch ${plural(3 - ex.try, 'Versuch', 'Versuche')}.` : `Das passt noch nicht ganz. Noch ${plural(3 - ex.try, 'Versuch', 'Versuche')}.`; return drawEx(); }
  result(false, c.a);
}
function drawEnd() {
  const n = S.ok + S.miss.length, firstOk = Math.max(0, n ? Math.round((S.total - S.miss.length) / S.total * 100) : 100), t = today(), g = mem.state.set.goal;
  app.innerHTML = `<header class="hero">${bus(S.miss.length ? 'Geschafft' : 'Fehlerfrei')}</header><div class="wrap main fin"><h1>${S.unit && S.k === 4 ? 'Einheit abgeschlossen' : 'Lektion geschafft'}</h1><p>${S.miss.length ? `${firstOk} % gleich beim ersten Mal. Den Rest hast du am Ende richtig gehabt.` : 'Alles beim ersten Mal richtig.'} Heute: ${t} von ${g} richtigen Antworten.</p>
  ${S.miss.length ? `<h2>Das kommt wieder</h2><ul class="list">${S.miss.filter(id => item(id)).map(id => `<li><button class="ib" data-a="say" data-v="${esc(item(id).en)}" aria-label="Anhören">${ic('sound')}</button><div><b lang="en">${esc(item(id).en)}</b><span>${esc(item(id).de)}</span></div></li>`).join('')}</ul>` : ''}</div>`;
  foot.innerHTML = `<div class="fb"><div class="wrap row">${S.miss.length ? '<button class="btn alt" data-a="fix">Fehler gleich üben</button>' : ''}<button class="btn" data-a="done">Zur Linie</button></div></div>`;
}
const asQ = (cs, f) => cs.map(c => ({ id: c.id, type: f ? f(c) : reviewType(c.id, c) }));
function pickMix(n) { const cs = allCards().map(c => ({ ...c, r: (c.m ? -4 : 0) + c.b + Math.random() * 5 - (c.d <= dayNo() ? 2 : 0) })).sort((a, b) => a.r - b.r), last = S?.q?.slice(-6).map(x => x.id) || []; const f = cs.filter(c => !last.includes(c.id)); return asQ((f.length ? f : cs).slice(0, n)); }
function only(mode) { const cs = shuffle(allCards()).sort((a, b) => (b.m || 0) - (a.m || 0) || a.b - b.b), s = cs.filter(c => !/:w/.test(c.id)), p = (s.length > 5 ? s : cs).slice(0, 12); const w = id => /:w/.test(id);
  begin(asQ(p, c => mode === 'ears' ? 'listen' : mode === 'mouth' ? (c.b < 2 ? 'read' : 'say') : w(c.id) ? 'typew' : 'type'), 'Üben', { mode }); }

/* ---------- Bedienung ---------- */
const act = {
  begin: v => { mem.state.start = v; mem.state.set.t = Date.now(); save('state'); render(); scrollTo(0, 0); },
  open: v => { open = open === v ? '' : v; const st = [...document.querySelectorAll('details')].map(d => d.open); render(); document.querySelectorAll('details').forEach((d, i) => d.open = st[i]); },
  lesson: (v, e) => { const u = unitOf(v), k = +e.dataset.k; const rev = asQ([...mistakes(), ...due()].filter(c => !c.id.startsWith(u.id + ':')).slice(0, 3)).map(x => ({ ...x, review: true })); begin(plan(u, k, rev), u.title, { unit: u.id, k }); },
  tip: v => { const u = unitOf(v); S = { q: [{ id: v + ':tip', type: 'tip' }], i: 0, ok: 0, total: 1, miss: [], extra: {}, info: true }; ex = {}; fb = null; drawEx(); scrollTo(0, 0); },
  fix: () => { begin(asQ(mistakes().slice(0, 12)), 'Fehler'); }, due: () => begin(asQ(due().slice(0, 15)), 'Auffrischen'),
  mix: () => begin(pickMix(10), 'Mix', { endless: true }), ears: () => only('ears'), mouth: () => only('mouth'), pen: () => only('pen'),
  gen: () => { open = makeUnit().id; render(); },
  fresh: v => { const u = unitOf(v), ss = pickSents(tplOf(v), 8, seenSents()), extra = {}, q = [];
    ss.forEach((s, i) => { extra['n' + Date.now().toString(36) + i] = s; });
    const ks = Object.keys(extra); [ks.slice(0, 4), ks.slice(4)].forEach(g => { g.forEach(k => q.push({ id: 'own:' + k, type: 'bank' })); shuffle(g).forEach((k, i) => q.push({ id: 'own:' + k, type: ['type', 'say', 'listen', 'gap'][i % 4] })); });
    begin(q, u.title, { extra }); },
  tale: async () => { const at = S, i = S.i, n = ++ex.run || (ex.run = 1); for (const s of item(S.q[S.i].id).sents) { if (S !== at || S.i !== i || ex.run !== n) return; await speak(s.en, .9); } },
  line: v => { ex.run = (ex.run || 0) + 1; (ex.shown ??= []).includes(+v) || ex.shown.push(+v); speak(item(S.q[S.i].id).sents[+v].en, .9); const y = scrollY; drawEx(); scrollTo(0, y); },
  sub: v => { sub = v; render(); scrollTo(0, 0); },
  pack: (v, e) => begin(packPlan(unitOf(v), +e.dataset.k), unitOf(v).title, { unit: v, k: +e.dataset.k }),
  story: v => begin(talePlan(unitOf(v)), unitOf(v).title, { unit: v, k: 4, step: 's' }), sound: v => begin(soundPlan(unitOf(v)), unitOf(v).title, { unit: v, k: 4, step: 's' }),
  review: () => begin(asQ([...mistakes().slice(0, 8), ...due().slice(0, 12)]), 'Wiederholen', { step: 'r' }),
  third: () => { const t = thirdStep(); if (t.id === 'dlg') { co.mode = 'chat'; co.sc = -1; coSave(); location.hash = 'coach'; } else act[t.id.startsWith('st') ? 'story' : 'sound'](t.id); },
  cta: () => $('.cta .btn').click(),
  weak: v => act.fresh(v),
  say: v => speak(v), slow: v => speak(v, .7), next: () => { if (S.info) { S = null; render(); } else next(); },
  quit: () => { hush(); if (mic) { mic.end = () => {}; mic.stop(); mic = null; } if (S.endless && S.ok) { S.i = S.q.length; S.total = S.ok + S.miss.length; return finish(); } S = null; fb = null; sess(); render(); }, done: () => { S = null; fb = null; render(); scrollTo(0, 0); },
  opt: v => { ex.pick = ex.opts[+v]; const x = S.q[S.i]; if (/^(pickde|pick|quiz|hear)$/.test(x.type)) check(); else drawEx(); },
  tok: v => { ex.used.push(+v); drawEx(); }, un: v => { ex.used.splice(+v, 1); drawEx(); },
  pair: (v, e) => { const k = e.dataset.s + v; if (e.dataset.s === 'l' && mem.state.set.auto) speak(item(v).en); if (!ex.sel || ex.sel[0] === e.dataset.s) ex.sel = k; else if (item(ex.sel.slice(1)).de === item(v).de) { ex.hit.push(v); if (!ex.bad[v]) tick(); ex.sel = null; } else { const a = ex.sel[0] === 'l' ? ex.sel.slice(1) : v; ex.bad[a] = 1; bad(a, 'pick'); if (!S.miss.includes(a)) S.miss.push(a); S.q.push({ id: a, type: 'pick', retry: true }); ex.sel = null; e.classList.add('shake'); sess(); setTimeout(() => S && ex.hit && drawEx(), 350); return; }
    drawEx(); if (ex.hit.length === S.q[S.i].ids.length) { S.ok++; next(); } },
  check, idk: () => result(false, ''),
  mute: () => { S.q = S.q.map((x, i) => i < S.i || !/^(read|say)$/.test(x.type) ? x : { ...x, type: x.type === 'say' ? (/:w/.test(x.id) ? 'typew' : 'type') : 'bank' }); if (mic) { mic.end = () => {}; mic.stop(); mic = null; } ex = {}; sess(); drawEx(); },
  mic: () => { ex.mmsg = ''; talk((t) => { ex.heard = t; const h = $('#heard'); if (h) h.textContent = t; }, heard); const h = $('#heard'); if (h && mic) { h.textContent = ''; ex.heard = ''; } },
  why: () => { const x = S.q[S.i]; fb.why = unitOf(x.id.split(':')[0]).tip.map(l => l.replace(/^> /, 'Beispiel: ').replace(' = ', ', ')).join('\n'); drawFoot(x, item(x.id)); },
  also: () => { const f = fb, x = S.q[S.i]; S.q = S.q.filter((q, i) => i <= S.i || !(q.retry && q.id === x.id)); if (!S.q.some(q => q.retry && q.id === x.id)) S.miss = S.miss.filter(i => i !== x.id);
    if (f.before) setCard(x.id, f.before); else { const [u, k] = x.id.split(':'); delete mem.cards[u][k]; }
    f.ok = true; f.over = true; S.ok++; tick(); if (!x.retry) good(x.id); write(LSS, { ...S, i: S.i + 1, t: Date.now() }); drawFoot(x, item(x.id)); },
  cm: v => { co.mode = v; coErr = ''; coSave(); render(); }, topic: () => { co.topic++; co.res = null; coSave(); render(); }, essay: checkEssay,
  scene: v => { co.sc = +v; co.step = 0; co.tries = 0; co.msgs = []; co.draft = ''; coErr = ''; botSays(); }, leave: () => { hush(); co.sc = -1; co.msgs = []; co.draft = ''; coErr = ''; coSave(); render(); }, reveal: () => answer('', true),
  backup: exportData, kb: () => { if (mic) { mic.end = () => {}; mic.on = () => {}; mic.stop(); mic = null; } srOff = true; mem.state.set.kb = true; mem.state.set.t = Date.now(); save(); ex.mmsg = ''; S ? drawEx() : render(); },
  tton: async () => { diag.heard = ''; const ok = await speak('Hello! This is your English app. Can you hear me?'); diag.heard = ok ? 'ask' : 'fail'; if (view === 'fortschritt' && !S) render(); }, tyes: () => { diag.heard = 'yes'; render(); }, tno: () => { diag.heard = 'no'; render(); },
  tmik: () => { if (!SR) { diag.micr = 'none'; return render(); } const was = srOff; if (!mic) { srOff = false; fails = 0; diag.said = ''; } talk(t => { diag.said = t; const e = $('#tsaid'); if (e) e.textContent = t; }, (a, err) => { diag.micr = diag.said ? 'yes' : err || 'silent'; if (diag.said) { srOff = false; mem.state.set.kb = false; mem.state.set.t = Date.now(); save(); } else srOff = was || srOff; if (view === 'fortschritt' && !S) render(); }); },
  ttext: async () => { diag.text = 'wait'; render(); try { diag.text = (await online('This is a beatiful day.')).some(m => m.replacements[0].value === 'beautiful') ? 'yes' : 'leer'; } catch (e) { diag.text = e?.status ? 'Fehler ' + e.status : navigator.onLine ? 'blockiert' : 'offline'; } if (view === 'fortschritt' && !S) render(); },
  de: v => { co.msgs[+v].show = 1; render(); },
  send: () => { const t = co.draft.trim(); if (!t) return; if (mic) { mic.end = () => {}; mic.on = () => {}; mic.stop(); mic = null; } hush(); answer(t.slice(0, 400)); },
  cmic: () => !canTalk() ? ($('#draft').focus(), $('#cmsg').textContent = 'Drück jetzt die Mikrofon-Taste deiner Tastatur und sprich Englisch.') : talk(t => { co.draft = t; const d = $('#draft'); if (d) d.value = t; }, (a, err) => { coSave(); const m = $('#cmsg'); if (m) m.textContent = err ? MICMSG[err] : ''; })
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) act[b.dataset.a](b.dataset.v, b); });
document.addEventListener('input', e => { const t = e.target; if (t.id === 'ans') { ex.text = t.value; if (/^(read|say)$/.test(S.q[S.i].type)) kbInput(t.value); const g = $('#go'); if (g) g.disabled = !t.value.trim(); } if (t.id === 'draft') { co.draft = t.value; coSave(); } if (t.id === 'essay') { co.essay = t.value; coSave(); } });
document.addEventListener('change', e => { const t = e.target, s = mem.state.set; if (t.id === 'restore') return void (t.files[0] && importData(t.files[0])); if (t.id === 'goal') s.goal = +t.value; else if (t.id === 'start') { mem.state.start = t.value; open = null; } else if (t.id === 'speak' || t.id === 'auto' || t.id === 'net' || t.id === 'kb') { s[t.id] = t.checked; if (t.id === 'kb') { srOff = !SR || t.checked; fails = 0; } } else return; s.t = Date.now(); save('state'); render(); });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { if (e.target.id === 'ans') { e.preventDefault(); if (!e.repeat) check(); } else if (e.target.id === 'draft') { e.preventDefault(); act.send(); } else if (S && !e.target.closest('button,a')) { const g = $('#go'); if (g && !g.disabled) { e.preventDefault(); g.click(); } } }
  if (S && !fb && ex.opts && /^[1-4]$/.test(e.key) && ex.opts[e.key - 1]) act.opt(e.key - 1); });
const route = () => { sub = ''; const v = location.hash.slice(1); view = ['lernen', 'ueben', 'coach', 'fortschritt'].includes(v) ? v : 'lernen'; hush(); msg = ''; if (S) { S = null; fb = null; sess(); } render(); scrollTo(0, 0); };
addEventListener('hashchange', route); 
view = ['ueben', 'coach', 'fortschritt'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'lernen';
{ const s = read(LSS); if (s && s.q && !s.end && Date.now() - s.t < 12 * 36e5 && mem.state.start) { S = s; if (S.i >= S.q.length && !S.endless) finish(); else { if (S.i >= S.q.length) S.q.push(...pickMix(10)); drawEx(); } } else render(); }
navigator.storage?.persist?.().catch(() => {});
if ('serviceWorker' in navigator && location.protocol === 'https:') { const had = !!navigator.serviceWorker.controller; navigator.serviceWorker.addEventListener('controllerchange', () => { if (!had) return; if (S || view === 'coach') { msg = 'Eine neue Version ist da. Schließ die App kurz und öffne sie wieder.'; } else location.reload(); }); navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {}); }
}
