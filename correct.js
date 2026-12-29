/* Korrektur ohne Internet: typische Fehler von Deutschsprachigen. [Muster, Ersatz, Erklärung] */
const PAST = { went: 'go', saw: 'see', bought: 'buy', ate: 'eat', took: 'take', gave: 'give', found: 'find', thought: 'think', wrote: 'write', came: 'come', said: 'say', knew: 'know', got: 'get', made: 'make', had: 'have', did: 'do', told: 'tell', left: 'leave', met: 'meet', slept: 'sleep', lost: 'lose', won: 'win', understood: 'understand', liked: 'like', worked: 'work', wanted: 'want', called: 'call', played: 'play', lived: 'live', needed: 'need', visited: 'visit' };
const WRONGPAST = { goed: 'went', buyed: 'bought', eated: 'ate', taked: 'took', gived: 'gave', finded: 'found', thinked: 'thought', writed: 'wrote', comed: 'came', knowed: 'knew', maked: 'made', sayed: 'said', telled: 'told', leaved: 'left', meeted: 'met', sleeped: 'slept', losed: 'lost', winned: 'won', drinked: 'drank', speaked: 'spoke', runned: 'ran', bringed: 'brought', catched: 'caught', teached: 'taught', payed: 'paid', feeled: 'felt', seed: 'saw' };
const THIRD = { go: 'goes', do: 'does', have: 'has', like: 'likes', want: 'wants', need: 'needs', work: 'works', live: 'lives', play: 'plays', know: 'knows', think: 'thinks', speak: 'speaks', eat: 'eats', drink: 'drinks', love: 'loves', come: 'comes', read: 'reads', watch: 'watches', sleep: 'sleeps', learn: 'learns' };
const BARE = Object.fromEntries(Object.entries(THIRD).map(([a, b]) => [b, a]));
const alt = o => Object.keys(o).join('|');
const RULES = [
[new RegExp(`\\b(did(?:n't| not)?(?: (?:you|he|she|it|we|they|i))?) (${alt(PAST)})\\b`, 'gi'), (m, a, b) => /n't|not|did \w/i.test(a) || a.includes(' ') ? `${a} ${PAST[b.toLowerCase()]}` : m, 'Nach did oder didn\'t steht das Verb in der Grundform. Die Vergangenheit steckt schon in did.'],
[new RegExp(`\\b(does(?:n't| not)?(?: (?:he|she|it))?) (${alt(BARE)})\\b`, 'gi'), (m, a, b) => `${a} ${BARE[b.toLowerCase()]}`, 'Nach does steht das Verb ohne -s.'],
[new RegExp(`\\b(${alt(WRONGPAST).replace('|seed', '')})\\b`, 'gi'), (m, a) => WRONGPAST[a.toLowerCase()], 'Das ist ein unregelmäßiges Verb, die Vergangenheit bekommt kein -ed.'],
[new RegExp(`(^|[.!?,;] |\\b(?:and|but|because|that) )(he|she|it) (${alt(THIRD)})\\b`, 'gi'), (m, z, a, b) => `${z}${a} ${THIRD[b.toLowerCase()]}`, 'Bei he, she, it bekommt das Verb ein -s.'],
[/\b(he|she|it) don't\b/gi, "$1 doesn't", 'Bei he, she, it heißt es doesn\'t.'],
[/\b(I|you|we|they) doesn't\b/gi, "$1 don't", 'Bei I, you, we, they heißt es don\'t.'],
[/\bsince ((?:one|two|three|four|five|six|seven|eight|nine|ten|\d+|a few|many|some) (?:minutes?|hours?|days?|weeks?|months?|years?))\b(?! ago)/gi, 'for $1', 'Für eine Dauer nimmst du for. since steht nur bei einem Startpunkt, etwa since 2020.'],
[/\bI (?:am|'m) agree\b|\bI'm agree\b/gi, 'I agree', 'agree ist selbst das Verb: I agree, ohne am.'],
[/\b(I|you|we|they)(?: am|'m| are|'re) not agree\b/gi, "$1 don't agree", 'agree ist selbst das Verb: I don\'t agree, ohne am.'],
[/\b(two|three|four|five|six|seven|eight|nine|ten|many|several) (dog|cat|car|house|brother|sister|friend|day|week|month|year|hour|minute|book|apple|room|bag|ticket|shoe|egg|student|teacher|hotel|table|chair|thing|word|question|colleague|language|euro)\b(?!-)/gi, '$1 $2s', 'Bei mehreren steht die Mehrzahl mit -s.'],
[/\binformations\b/gi, 'information', 'information hat im Englischen keine Mehrzahl.'],
[/\badvices\b/gi, 'advice', 'advice hat keine Mehrzahl. Einzeln: a piece of advice.'],
[/\bfurnitures\b/gi, 'furniture', 'furniture hat keine Mehrzahl.'],
[/\bhomeworks\b/gi, 'homework', 'homework hat keine Mehrzahl.'],
[/\bpeople is\b/gi, 'people are', 'people ist Mehrzahl, also are.'],
[/\b(better|worse|bigger|smaller|older|younger|faster|cheaper|taller|easier) (?:as|then)\b/gi, '$1 than', '„als“ heißt beim Vergleich than.'],
[/\bmore (better|bigger|smaller|older|younger|faster|cheaper|easier|worse)\b/gi, '$1', 'Diese Form ist schon gesteigert, more ist zu viel.'],
[/\b(can|must|should|could|might|will|would) to (?=[a-z])/gi, '$1 ', 'Nach can, must, should und will folgt das Verb ohne to.'],
[/\b(want|wants|need|needs) (buy|go|eat|drink|see|learn|have|make|do|pay|sleep|know|work)\b/gi, '$1 to $2', 'Nach want und need brauchst du to vor dem nächsten Verb.'],
[/\bI want that you\b/gi, 'I want you to', '„Ich möchte, dass du“ heißt I want you to.'],
[/\blook(ing)? forward to (see|hear|meet|visit|work)\b/gi, (m, a, b) => `look${a || ''} forward to ${b === 'see' ? 'seeing' : b + 'ing'}`, 'Nach look forward to steht die -ing-Form.'],
[/\binterested on\b/gi, 'interested in', 'Es heißt interested in.'],
[/\bgood in (cooking|swimming|singing|dancing|english|maths|sports?)\b/gi, 'good at $1', '„gut in“ heißt good at.'],
[/\bif I would (have|be|know)\b/gi, (m, b) => 'if I ' + { have: 'had', be: 'were', know: 'knew' }[b.toLowerCase()], 'Im if-Teil steht kein would, sondern die Vergangenheit.'],
[/\b([Yy]ou|[Ww]e|[Tt]hey) was\b/g, '$1 were', 'Bei you, we, they heißt es were.'],
[/\bI were (?=(?:in|at|on|tired|happy|ill|there|here)\b)/g, 'I was ', 'Bei I heißt es was.'],
[/\b(I|you|we|they) has\b/gi, '$1 have', 'has steht nur bei he, she, it.'],
[/\b(I|you|we|they) is\b/g, (m, a) => a === 'I' ? 'I am' : a + ' are', 'Achte auf die Form von be: I am, you/we/they are.'],
[/\bmake (a|some|many)? ?(photo|picture)s?\b/gi, (m, a) => m.replace(/make/i, 'take'), 'Fotos „macht“ man mit take.'],
[/\ba (hour|apple|egg|orange|umbrella|old|interesting|important|expensive|easy|office|engineer|idea|exam|animal)\b/gi, 'an $1', 'Vor einem Vokal-Laut steht an.'],
[/\ban (car|house|dog|cat|book|teacher|student|university|big|small|new|nice|good)\b/gi, 'a $1', 'an steht nur vor einem Vokal-Laut.'],
[/\bi(?='m\b|'ve\b|'ll\b|'d\b| )/g, 'I', 'I schreibt man immer groß.']
];
function localCheck(text) {
  const out = [];
  for (const [re, to, why] of RULES) for (const m of text.matchAll(re)) {
    let v = m[0].replace(new RegExp(re.source, re.flags.replace('g', '')), to);
    if (typeof to === 'function') v = to(...m); else if (v === m[0]) v = to.replace(/\$(\d)/g, (_, n) => m[n] ?? '');
    const lead = m[0].match(/^[^\w]*/)[0].length; if (lead && v.startsWith(m[0].slice(0, lead))) { m.index += lead; m[0] = m[0].slice(lead); v = v.slice(lead); }
    if (v !== m[0] && !out.some(o => overlap(o, { offset: m.index, length: m[0].length }))) out.push({ offset: m.index, length: m[0].length, replacements: [{ value: v }], why }); }
  return out.sort((a, b) => a.offset - b.offset);
}
const overlap = (a, b) => a.offset < b.offset + b.length && b.offset < a.offset + a.length;
/* Eine Übungsantwort mit der Lösung vergleichen und den Unterschied auf Deutsch benennen */
function diagnose(given, target) {
  if (!given || !given.trim()) return '';
  const rule = localCheck(given).find(r => r.why !== RULES[RULES.length - 1][2]); if (rule) return `„${rule.replacements[0].value.trim()}“ statt „${given.slice(rule.offset, rule.offset + rule.length).trim()}“. ${rule.why}`;
  const g = norm(given), t = norm(target), extra = [...g], miss = [];
  for (const w of t) { const i = extra.indexOf(w); if (i < 0) miss.push(w); else extra.splice(i, 1); }
  if (!miss.length && !extra.length) return 'Alle Wörter stimmen, nur die Reihenfolge ist anders.';
  const q = a => a.map(w => `„${w === 'i' ? 'I' : w}“`).join(', ');
  if (miss.length > 3) return '';
  if (!extra.length) return `Es fehlt ${q(miss)}.`; if (!miss.length) return `${q(extra)} ist hier zu viel.`;
  return extra.length <= 3 ? `Du hast ${q(extra)} verwendet, hier passt ${q(miss)}.` : '';
}
