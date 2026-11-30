/* verbs.js — "Verbtabelle": every verb from the lessons, conjugated by js/grammar.js, grouped by type.
 * Used by the in-app page (#/verben) and by scripts/verbtabelle.js (docs/VERBEN_L1-12.md). */
(() => {
const App = (window.App = window.App || {});
const G = window.Grammar;
const SPECIAL = ['sein', 'haben', 'können', 'mögen', 'möchten', 'wissen'];

/* collect verbs: first lesson where each verb appears; extras optional */
function collect({ extra = false, upto = 'L12' } = {}) {
  const out = new Map();
  const ids = DE.order.filter((id) => !DE.lessons[id].test);
  const last = ids.indexOf(upto) >= 0 ? ids.indexOf(upto) : ids.length - 1;
  for (const id of ids.slice(0, last + 1)) {
    const l = DE.lessons[id];
    for (const g of l.vocab) {
      if (g.extra && !extra) continue;
      for (const v of g.items) {
        if (!G.isVerb(v)) continue;
        const inf = v.w.trim().split(' ').pop();
        if (out.has(inf)) continue;
        const c = G.conjugate(v.w);
        out.set(inf, { inf, lesson: id, en: v.en.replace(/\s*\(.*?\)\s*$/, '').replace(/\s*→.*$/, ''), extra: !!g.extra, refl: /^sich /.test(v.w), c, type: typeOf(inf, c) });
      }
    }
  }
  return [...out.values()];
}
const vowelChange = (c) => {
  if (/(eln|ern)$/.test(c.inf)) return false;
  const ich = c.pres[0].split(' ')[0].replace(/e$/, ''), du = c.pres[1].split(' ')[0];
  if (du === ich + 'est' || du === ich + 'st' || du === ich + 't') return false;
  return du.replace(/e?s?t$/, '') !== ich;
};
function typeOf(inf, c) {
  if (SPECIAL.includes(inf)) return 'special';
  if (c.sep) return 'sep';
  if (/ieren$/.test(inf)) return 'ieren';
  if (vowelChange(c)) return 'vowel';
  if (c.strong) return 'strongpart';
  return 'regular';
}
const GROUPS = [
  ['special', 'Hilfs- & Modalverben, wissen', 'Learn these by heart. ich and er/sie/es have the same form for the modal verbs and wissen (ich kann, er kann).'],
  ['vowel', 'Verben mit Vokalwechsel (du + er/sie/es)', 'The stem vowel changes only for du and er/sie/es: e → i (sprechen → spricht), e → ie (sehen → sieht), a → ä (fahren → fährt).'],
  ['sep', 'Trennbare Verben', 'In Präsens the prefix goes to the END (Ich rufe dich an). Perfekt: prefix + ge + participle (angerufen). Stress on the prefix.'],
  ['ieren', 'Verben auf -ieren', 'Regular in Präsens. Perfekt has NO ge-: telefoniert, studiert.'],
  ['strongpart', 'Präsens regelmäßig – Partizip unregelmäßig', 'Normal endings in Präsens, but the Perfekt participle ends in -en and often changes the vowel: schreiben → geschrieben, trinken → getrunken, finden → gefunden. Learn the participle with the verb.'],
  ['regular', 'Regelmäßige Verben', 'Endings -e, -st, -t, -en, -t, -en. Partizip: ge- … -t (gemacht). Stem on -t/-d (arbeiten) → du arbeitest, er arbeitet, ge…et. Stem on -s/-ß/-z (tanzen) → du tanzt.'],
];
App.Verbs = { collect, GROUPS, SPECIAL, vowelChange };
})();
