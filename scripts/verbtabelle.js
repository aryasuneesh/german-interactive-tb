/* Generates docs/VERBEN_L1-12.md from the app's data + grammar engine.
 * Run: node scripts/verbtabelle.js */
global.window = global;
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..') + '/';
const html = fs.readFileSync(R + 'index.html', 'utf8');
for (const s of [...html.matchAll(/src="((data|js)\/[^"]+)"/g)].map((m) => m[1])) if (/data\/|grammar|verbs/.test(s)) eval(fs.readFileSync(R + s, 'utf8'));
const G = Grammar, PR = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'];
const vs = App.Verbs.collect({ upto: 'M4' });
let md = `# Verbtabelle – Menschen A1.1, Lektion 1–12

All **${vs.length} verbs** from Kursbuch + Arbeitsbuch L1–12 (incl. Modul-Plus pages), conjugated in Präsens, Präteritum, Perfekt and Imperativ.
Generated from the app (\`node scripts/verbtabelle.js\`). Same table in the app: **Verben** tab (with audio, search, print).

## Die Muster auf einen Blick

| | regelmäßig *machen* | -t/-d-Stamm *arbeiten* | -s/-ß/-z *heißen* | Vokalwechsel *fahren · sprechen · sehen* | trennbar *anrufen* | Modalverb *können* | *sein · haben* |
|---|---|---|---|---|---|---|---|
| ich | mach**e** | arbeit**e** | heiß**e** | fahre · spreche · sehe | rufe … **an** | **kann** | bin · habe |
| du | mach**st** | arbeit**est** | heiß**t** | f**ä**hrst · spr**i**chst · s**ie**hst | rufst … an | kann**st** | bist · hast |
| er/sie/es | mach**t** | arbeit**et** | heiß**t** | f**ä**hrt · spr**i**cht · s**ie**ht | ruft … an | **kann** | ist · hat |
| wir | mach**en** | arbeit**en** | heiß**en** | fahren · sprechen · sehen | rufen … an | können | sind · haben |
| ihr | mach**t** | arbeit**et** | heiß**t** | fahrt · sprecht · seht | ruft … an | könnt | seid · habt |
| sie/Sie | mach**en** | arbeit**en** | heiß**en** | fahren · sprechen · sehen | rufen … an | können | sind · haben |
| **Perfekt** | hat **ge**mach**t** | hat **ge**arbeit**et** | hat **ge**heiß**en** | **ist** gefahren · hat gesprochen | hat an**ge**rufen | hat gekonnt | ist gewesen · hat gehabt |
| **Präteritum** | mach**te** | arbeit**ete** | hieß | fuhr · sprach · sah | rief … an | konnte | **war · hatte** |

- **Perfekt mit *sein*** = movement from A to B or change of state (gehen, fahren, fliegen, kommen, aufstehen, bleiben, passieren …). Everything else: *haben*.
- **-ieren** and **be-/ver-/ge-** verbs have **no ge-**: telefoniert, bekommen, gefallen.
- **Trennbar:** prefix at the end in Präsens (*Ich rufe dich an*); together after a modal (*Ich kann dich anrufen*); *ge* in the middle in Perfekt (*angerufen*).
- **Präteritum:** at A1 you only need *war, hatte* and the modal verbs (*konnte, mochte, wollte*). The rest is listed for completeness.

`;
for (const [k, title, note] of App.Verbs.GROUPS) {
  const list = vs.filter((v) => v.type === k); if (!list.length) continue;
  md += `## ${title} (${list.length})\n\n${note}\n\n| Infinitiv | L | ${PR.join(' | ')} | Präteritum | Perfekt | Imperativ (du · ihr · Sie) |\n|${'---|'.repeat(PR.length + 5)}\n`;
  for (const v of list) {
    const c = v.c, aux = c.aux === 'sein' ? '**ist**' : 'hat';
    md += `| **${v.inf}**<br>*${v.en.replace(/\|/g, '/')}* | ${v.lesson} | ${c.pres.join(' | ')} | ${c.prat[0]} | ${aux} ${c.part} | ${c.imp ? c.imp.join(' · ') : '—'} |\n`;
  }
  md += '\n';
}
const sein = vs.filter((v) => v.c.aux === 'sein').map((v) => `${v.inf} → ist ${v.c.part}`);
const irr = vs.filter((v) => v.c.strong && v.c.aux !== 'sein' && !App.Verbs.SPECIAL.includes(v.inf)).map((v) => `${v.inf} → hat ${v.c.part}`);
md += `## Zum Auswendiglernen\n\n**Perfekt mit sein (${sein.length}):** ${sein.join(' · ')}\n\n**Unregelmäßiges Partizip mit haben (${irr.length}):** ${irr.join(' · ')}\n`;
fs.writeFileSync(R + 'docs/VERBEN_L1-12.md', md);
console.log('wrote docs/VERBEN_L1-12.md with', vs.length, 'verbs');
