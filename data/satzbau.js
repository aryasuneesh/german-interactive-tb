/* Satzbau — sentence structure guide for A1.1 (L1–12): verb position, inversion, adverbs, Satzklammer,
 * connectors, negation, questions. Rendered by the "Satzbau" tab; exported to docs/Satzbau_A1.pdf. */
(() => {
// Position table: rows = [pos0, pos1, verb, middle, end, punctuation?, note?]
const T = (rows, opts = {}) => `<div class="gram"><table class="gtable sb"><tr>${opts.noP0 ? '' : '<th class="p0">Pos. 0</th>'}<th class="p1">Position 1</th><th class="p2">Pos. 2 · Verb</th><th class="pm">Mittelfeld</th><th class="pe">Satzende · Verb 2</th>${opts.note ? '<th></th>' : ''}</tr>${rows.map((r) => `<tr>${opts.noP0 ? '' : `<td class="p0">${r[0] || ''}</td>`}<td class="p1">${r[1] || ''}</td><td class="p2">${r[2] || ''}</td><td class="pm">${r[3] || ''}</td><td class="pe">${r[4] || ''}${r[5] || ''}</td>${opts.note ? `<td class="small muted">${r[6] || ''}</td>` : ''}</tr>`).join('')}</table></div>`;
const X = (bad, good, why) => `<tr><td class="bad">✗ ${bad}</td><td class="good">✓ ${good}</td><td class="small">${why}</td></tr>`;

DE.satzbau = {
  sections: [
    { id: 'regel', title: '1 · Die Grundregel: das Verb steht auf Position 2', html: `
      <p>In a German statement the <b>conjugated verb is always the 2nd element</b>. Not the 2nd <i>word</i>: the 2nd <i>building block</i>. Position 1 can be one word or a whole phrase.</p>
      ${T([
        ['', 'Ich', 'wohne', 'seit zwei Jahren in Mannheim', '', '.'],
        ['', 'Meine Schwester', 'spricht', 'sehr gut Englisch', '', '.'],
        ['', 'Der neue Tisch aus Italien', 'kostet', '1478 Euro', '', '.'],
        ['', 'Heute Abend', 'gehe', 'ich ins Kino', '', '.'],
      ], { noP0: true })}
      <p>Everything in position 1 counts as <b>one</b> block: <i>Der neue Tisch aus Italien</i> (5 words) is position 1, and the verb comes right after it.</p>
      <p class="tip">Rule of thumb: <b>find the verb, count one block before it.</b> If there are two blocks before the verb, the sentence is wrong.</p>` },

    { id: 'inversion', title: '2 · Inversion: etwas anderes auf Position 1', html: `
      <p>You can put <b>almost anything</b> in position 1 to emphasise it or link to the previous sentence: a time, a place, an adverb, an object. The verb <b>stays in position 2</b>, so the <b>subject moves behind the verb</b>. That swap is called <i>Inversion</i>.</p>
      ${T([
        ['', 'Ich', 'habe', 'heute keine Zeit', '', '.', 'normal'],
        ['', '<b>Heute</b>', 'habe', '<u>ich</u> keine Zeit', '', '.', 'time first'],
        ['', '<b>Leider</b>', 'habe', '<u>ich</u> heute keine Zeit', '', '.', 'adverb first'],
        ['', '<b>Am Montag</b>', 'spiele', '<u>ich</u> Fußball', '', '.', 'day first'],
        ['', '<b>Um acht Uhr</b>', 'fährt', '<u>der Zug</u>', 'ab', '.', 'clock time first'],
        ['', '<b>In Berlin</b>', 'wohnt', '<u>meine Tante</u>', '', '.', 'place first'],
        ['', '<b>Den Kuchen</b>', 'habe', '<u>ich</u> gebacken', '', '!', 'object first (emphasis)'],
        ['', '<b>Gestern</b>', 'bin', '<u>ich</u> nach Köln', 'gefahren', '.', 'with Perfekt'],
      ], { noP0: true, note: true })}
      <h4>What typically goes in position 1</h4>
      <table class="gtable"><tr><th>type</th><th>examples (all followed directly by the verb)</th></tr>
      <tr><td>time</td><td>heute, morgen, gestern, jetzt, dann, danach, später, zuerst, am Montag, am Wochenende, am Abend, um 8 Uhr, im Sommer, im Mai, letzte Woche, nächstes Jahr, von 9 bis 17 Uhr</td></tr>
      <tr><td>place</td><td>hier, dort, da, zu Hause, in Berlin, im Büro, am Bahnhof</td></tr>
      <tr><td>attitude adverbs</td><td>leider, vielleicht, natürlich, zum Glück, wirklich, hoffentlich</td></tr>
      <tr><td>frequency</td><td>oft, manchmal, immer, nie (<i>Manchmal gehe ich ins Kino.</i>)</td></tr></table>
      <p class="tip">The classic English-speaker mistake: <s>Heute ich habe keine Zeit.</s> That puts 2 blocks before the verb. Say <b>Heute habe ich keine Zeit.</b></p>` },

    { id: 'fragen', title: '3 · Fragen und Imperativ: Verb auf Position 1 oder 2', html: `
      <h4>W-Fragen: W-Wort on position 1, verb on 2</h4>
      ${T([
        ['', 'Woher', 'kommst', 'du', '', '?'],
        ['', 'Wann', 'fährt', 'der Zug', 'ab', '?'],
        ['', 'Was', 'hast', 'du heute', 'gemacht', '?'],
        ['', 'Wie viele Kinder', 'hast', 'du', '', '?'],
        ['', 'Wie oft', 'gehst', 'du ins Kino', '', '?'],
      ], { noP0: true })}
      <h4>Ja/Nein-Fragen: verb on position 1 (no W-word)</h4>
      ${T([
        ['', '', '<b>Kommst</b>', 'du aus Indien', '', '?'],
        ['', '', '<b>Kannst</b>', 'du gut Gitarre', 'spielen', '?'],
        ['', '', '<b>Rufst</b>', 'du mich morgen', 'an', '?'],
        ['', '', '<b>Hast</b>', 'du die Hausaufgaben schon', 'gemacht', '?'],
      ], { noP0: true })}
      <h4>Imperativ: verb on position 1, too</h4>
      ${T([
        ['', '', '<b>Komm</b>', 'bitte', 'mit', '!'],
        ['', '', '<b>Hören</b>', 'Sie', 'zu', '!'],
        ['', '', '<b>Ruf</b>', 'mich bitte', 'an', '!'],
      ], { noP0: true })}
      <h4>Die Fragewörter (A1)</h4>
      <table class="gtable"><tr><th>W-Wort</th><th>asks for</th><th>example</th></tr>
      <tr><td>wer?</td><td>person (subject)</td><td>Wer ist das?</td></tr>
      <tr><td>was?</td><td>thing / action</td><td>Was machst du?</td></tr>
      <tr><td>wie?</td><td>how / name</td><td>Wie heißt du? Wie geht's?</td></tr>
      <tr><td>wo?</td><td>where (location)</td><td>Wo wohnst du?</td></tr>
      <tr><td>woher?</td><td>where from</td><td>Woher kommen Sie?</td></tr>
      <tr><td>wohin?</td><td>where to (A1.2)</td><td>Wohin fährst du?</td></tr>
      <tr><td>wann?</td><td>when</td><td>Wann beginnt der Kurs?</td></tr>
      <tr><td>wie spät? / um wie viel Uhr?</td><td>time</td><td>Wie spät ist es? Um wie viel Uhr kommst du?</td></tr>
      <tr><td>wie viel? / wie viele?</td><td>amount (uncountable / countable)</td><td>Wie viel kostet das? Wie viele Geschwister hast du?</td></tr>
      <tr><td>wie lange? · wie oft? · wie alt?</td><td>duration · frequency · age</td><td>Wie lange dauert das Fest? Wie oft joggst du? Wie alt bist du?</td></tr>
      <tr><td>warum?</td><td>why</td><td>Warum kommst du nicht?</td></tr>
      <tr><td>welche/r/s?</td><td>which</td><td>Welche Sprachen sprichst du?</td></tr></table>
      <h4>Antworten: ja – nein – doch</h4>
      <p><i>Kommst du?</i> → <b>Ja</b>, ich komme. / <b>Nein</b>, ich komme nicht.<br><i>Kommst du <u>nicht</u>?</i> → <b>Doch</b>, ich komme! / <b>Nein</b>, ich komme nicht.</p>` },

    { id: 'klammer', title: '4 · Die Satzklammer: zwei Verbteile, ein Rahmen', html: `
      <p>When the verb has two parts, the conjugated part stays in <b>position 2</b> (or 1 in a question) and the second part goes to the <b>very end</b>. Everything else sits <b>inside</b> the bracket.</p>
      <table class="gtable"><tr><th>bracket type</th><th>Verb 1 (pos. 2)</th><th>Verb 2 (end)</th><th>L</th></tr>
      <tr><td>Modalverb</td><td>kann, möchte, muss …</td><td>infinitive: <i>spielen</i></td><td>7, 9</td></tr>
      <tr><td>trennbares Verb</td><td>rufe, steige, kaufe …</td><td>prefix: <i>an, ein, ein</i></td><td>10</td></tr>
      <tr><td>Perfekt</td><td>habe / bin</td><td>participle: <i>gemacht, gefahren</i></td><td>11, 12</td></tr></table>
      ${T([
        ['', 'Ich', 'kann', 'sehr gut', 'kochen', '.', 'Modalverb'],
        ['', 'Wir', 'möchten', 'am Samstag ins Kino', 'gehen', '.', 'möchten + Infinitiv'],
        ['', 'Ich', 'rufe', 'dich morgen um acht', 'an', '.', 'trennbar'],
        ['', 'Der Zug', 'kommt', 'um 13:50 Uhr in Hamburg', 'an', '.', 'trennbar'],
        ['', 'Ich', 'habe', 'gestern lange', 'geschlafen', '.', 'Perfekt (haben)'],
        ['', 'Sie', 'ist', 'letztes Jahr nach Wien', 'geflogen', '.', 'Perfekt (sein)'],
      ], { noP0: true, note: true })}
      <h4>Klammer + Inversion + Frage, combined</h4>
      ${T([
        ['', 'Am Wochenende', 'kann', 'ich dich am Bahnhof', 'abholen', '.', 'modal + separable: verb stays TOGETHER at the end'],
        ['', 'Gestern', 'habe', 'ich meine Mutter', 'angerufen', '.', 'Perfekt + separable: an-ge-rufen'],
        ['', 'Heute Abend', 'kaufe', 'ich noch Brötchen', 'ein', '.', 'inversion + separable'],
        ['', 'Wann', 'bist', 'du', 'angekommen', '?', 'W-question + Perfekt'],
        ['', '', 'Möchtest', 'du einen Kaffee', 'trinken', '?', 'yes/no question + modal'],
      ], { noP0: true, note: true })}
      <p class="tip">Think of a sandwich: Verb 1 and Verb 2 are the bread, and everything else is the filling. English speakers want to put the participle right after <i>haben</i>: <s>Ich habe gemacht die Hausaufgaben.</s> → <b>Ich habe die Hausaufgaben gemacht.</b></p>` },

    { id: 'konnektoren', title: '5 · Sätze verbinden: und, aber, oder, denn (Position 0) vs. dann (Position 1)', html: `
      <p><b>und, aber, oder, denn, sondern</b> stand <b>outside</b> the sentence on "position 0". They change nothing, and the next part is a normal sentence with the verb in position 2.</p>
      ${T([
        ['und', 'ich', 'trinke', 'einen Kaffee', '', '.'],
        ['aber', 'ich', 'habe', 'heute keine Zeit', '', '.'],
        ['oder', 'wir', 'gehen', 'ins Kino', '', '?'],
        ['denn', 'ich', 'muss', '', 'arbeiten', '.'],
        ['aber', 'heute', 'habe', 'ich keine Zeit', '', '.'],
      ])}
      <p>Full sentences: <i>Ich esse ein Brötchen, <b>und</b> ich trinke einen Kaffee.</i> · <i>Ich komme gern, <b>aber</b> ich habe heute keine Zeit.</i> · <i>Ich komme nicht, <b>denn</b> ich muss arbeiten.</i> (denn = because; formally A1.2)</p>
      <p><b>dann, danach, zuerst, später, deshalb (A2), trotzdem (A2)</b> are <b>adverbs</b>: they take <b>position 1</b>, so the verb comes next and the subject goes behind it.</p>
      ${T([
        ['', '<b>Zuerst</b>', 'frühstücke', 'ich', '', '.'],
        ['', '<b>Dann</b>', 'fahre', 'ich ins Büro', '', '.'],
        ['', '<b>Danach</b>', 'habe', 'ich einen Termin', '', '.'],
        ['', '<b>Später</b>', 'kaufe', 'ich noch', 'ein', '.'],
      ], { noP0: true })}
      <table class="gtable"><tr><th>Position 0 (no inversion)</th><th>Position 1 (inversion!)</th></tr>
      <tr><td>und · aber · oder · denn · sondern</td><td>dann · danach · zuerst · später · also · deshalb · trotzdem · leider · vielleicht</td></tr>
      <tr><td><i>…, <b>aber</b> ich komme morgen.</i></td><td><i>…, <b>dann</b> komme ich morgen.</i></td></tr></table>
      <p class="tip">Mnemonic: <b>ADUSO</b> = <b>a</b>ber, <b>d</b>enn, <b>u</b>nd, <b>s</b>ondern, <b>o</b>der. These are the "zero" words that don't count. (weil, dass, wenn send the verb to the END. That's A2, L26–28.)</p>` },

    { id: 'mittelfeld', title: '6 · Das Mittelfeld: Reihenfolge in der Mitte', html: `
      <p>What goes in the middle, and in which order? At A1 three rules cover almost everything:</p>
      <ol>
      <li><b>Subject right after the verb</b> when it is not in position 1: <i>Heute <b>gehe ich</b> …</i></li>
      <li><b>Time before place</b>: <i>Ich gehe <u>heute</u> <u>ins Kino</u>.</i> · <i>Wir fahren <u>am Samstag</u> <u>nach Berlin</u>.</i></li>
      <li><b>Te-Ka-Mo-Lo</b> for longer sentences: <b>Te</b>mporal (when), <b>Ka</b>usal (why), <b>Mo</b>dal (how), <b>Lo</b>kal (where): <i>Ich fahre <u>morgen</u> <u>wegen der Prüfung</u> <u>mit dem Zug</u> <u>nach Köln</u>.</i></li></ol>
      ${T([
        ['', 'Ich', 'fahre', '<u>morgen</u> · <u>mit dem Zug</u> · <u>nach Köln</u>', '', '.', 'Te – Mo – Lo'],
        ['', 'Wir', 'treffen', 'uns <u>um 8 Uhr</u> <u>vor dem Kino</u>', '', '.', 'time before place'],
        ['', 'Anna', 'ist', '<u>gestern</u> <u>mit dem Rad</u> <u>zur Uni</u>', 'gefahren', '.', 'Te – Mo – Lo + Perfekt'],
      ], { noP0: true, note: true })}
      <p>Short pronouns (mich, dich, ihn, es …) come early, right after the verb/subject: <i>Ich rufe <b>dich</b> morgen an.</i> · <i>Kannst du <b>mich</b> abholen?</i></p>` },

    { id: 'adverbien', title: '7 · Adverbien: welche, was sie bedeuten, wo sie stehen', html: `
      <table class="gtable"><tr><th>type</th><th>adverbs (A1)</th><th>typical position</th><th>example</th></tr>
      <tr><td><b>Zeit</b></td><td>jetzt, heute, morgen, gestern, bald, dann, danach, zuerst, später, schon, noch, noch nicht, erst, gerade, sofort</td><td>pos. 1 or right after verb/subject</td><td><i>Ich bin <b>gerade</b> im Zug.</i> · <i><b>Morgen</b> habe ich Zeit.</i></td></tr>
      <tr><td><b>Häufigkeit</b></td><td>nie · fast nie · selten · manchmal · oft · meistens · immer · täglich · jeden Tag</td><td>after verb/subject</td><td><i>Ich trinke <b>immer</b> Kaffee.</i> · <i>Er geht <b>nie</b> ins Theater.</i></td></tr>
      <tr><td><b>Ort</b></td><td>hier, dort, da, links, rechts, oben, unten, zu Hause, draußen</td><td>end of middle field (after time)</td><td><i>Ich arbeite heute <b>zu Hause</b>.</i></td></tr>
      <tr><td><b>Grad</b></td><td>sehr, zu, ganz, ziemlich, ein bisschen, wirklich, so, gar nicht</td><td>directly before the adjective/adverb</td><td><i>Das ist <b>zu</b> teuer.</i> · <i>Sie spricht <b>sehr</b> gut Englisch.</i></td></tr>
      <tr><td><b>Einstellung</b></td><td>leider, vielleicht, natürlich, gern, lieber, auch, nur, sogar</td><td>pos. 1 or after the verb</td><td><i><b>Leider</b> kann ich nicht.</i> · <i>Ich komme <b>auch</b>.</i></td></tr>
      <tr><td><b>Partikeln</b></td><td>denn, doch, mal, ja, aber</td><td>middle field, never position 1</td><td><i>Wo ist <b>denn</b> der Schlüssel?</i> · <i>Kann ich <b>mal</b> telefonieren?</i> · <i>Das ist <b>aber</b> teuer!</i></td></tr></table>
      <h4>gern · lieber · am liebsten (to like doing)</h4>
      <p><b>gern</b> goes after the verb: <i>Ich koche <b>gern</b>.</i> <i>Ich spiele <b>nicht gern</b> Tennis.</i> Comparative: <i>Ich trinke <b>lieber</b> Tee.</i> Superlative: <i><b>Am liebsten</b> esse ich Pizza.</i> (inversion!)</p>
      <p>Compare: <b>mögen</b> + noun (<i>Ich mag Pizza.</i>), <b>gern</b> + verb (<i>Ich esse gern Pizza.</i>), <b>möchten</b> = would like now (<i>Ich möchte eine Pizza.</i>).</p>
      <h4>schon · noch · noch nicht · erst</h4>
      <p><i>Bist du <b>schon</b> fertig? – Nein, <b>noch nicht</b>.</i> · <i>Ich habe <b>noch</b> eine Frage.</i> · <i>Er kommt <b>erst</b> um 10 Uhr.</i> (= not until 10, later than expected) · <i>Sie ist <b>erst</b> 5.</i> (= only)</p>` },

    { id: 'negation', title: '8 · Verneinung: wo steht nicht?', html: `
      <p><b>kein</b> negates nouns with <i>ein</i> or no article (<i>Ich habe <b>keinen</b> Hund.</i>). <b>nicht</b> negates everything else. Where does <b>nicht</b> go?</p>
      <table class="gtable"><tr><th>rule</th><th>example</th></tr>
      <tr><td>whole sentence → as far back as possible (after objects and time)</td><td><i>Ich kenne den Mann <b>nicht</b>.</i> · <i>Er kommt heute <b>nicht</b>.</i></td></tr>
      <tr><td>before the 2nd verb part (bracket end)</td><td><i>Ich kann <b>nicht</b> kommen.</i> · <i>Ich habe ihn <b>nicht</b> gesehen.</i> · <i>Der Zug kommt <b>nicht</b> an.</i></td></tr>
      <tr><td>before adjectives / adverbs</td><td><i>Das ist <b>nicht</b> teuer.</i> · <i>Ich tanze <b>nicht</b> gern.</i> · <i>Er spricht <b>nicht</b> gut Deutsch.</i></td></tr>
      <tr><td>before places / prepositional phrases</td><td><i>Sie wohnt <b>nicht</b> in Köln.</i> · <i>Ich fahre <b>nicht</b> mit dem Bus.</i></td></tr>
      <tr><td>before the specific word you contrast (+ sondern)</td><td><i>Ich komme <b>nicht</b> heute, <b>sondern</b> morgen.</i></td></tr></table>
      ${T([
        ['', 'Ich', 'habe', 'heute leider', '<b>nicht</b> gearbeitet', '.'],
        ['', 'Heute', 'kann', 'ich leider', '<b>nicht</b> kommen', '.'],
        ['', 'Wir', 'haben', '<b>keine</b> Zeit', '', '.'],
      ], { noP0: true })}` },

    { id: 'fehler', title: '9 · Typische Fehler (und wie man sie vermeidet)', html: `
      <table class="gtable"><tr><th>falsch</th><th>richtig</th><th>why</th></tr>
      ${X('Heute ich gehe ins Kino.', 'Heute <b>gehe ich</b> ins Kino.', 'time in pos. 1 → verb, then subject')}
      ${X('Ich kann spielen Gitarre.', 'Ich kann Gitarre <b>spielen</b>.', 'infinitive to the end')}
      ${X('Ich habe gekauft ein Buch.', 'Ich habe ein Buch <b>gekauft</b>.', 'participle to the end')}
      ${X('Ich anrufe dich morgen.', 'Ich <b>rufe</b> dich morgen <b>an</b>.', 'separable prefix to the end')}
      ${X('Ich kann dich an morgen rufen.', 'Ich kann dich morgen <b>anrufen</b>.', 'with a modal: separable verb stays together')}
      ${X('Du kommst aus Indien?', '<b>Kommst du</b> aus Indien?', 'neutral yes/no question = verb first (the other is only for surprise)')}
      ${X('Wo du wohnst?', 'Wo <b>wohnst du</b>?', 'W-question: verb in pos. 2')}
      ${X('Dann ich fahre nach Hause.', 'Dann <b>fahre ich</b> nach Hause.', 'dann = pos. 1 → inversion')}
      ${X('Aber habe ich keine Zeit.', 'Aber <b>ich habe</b> keine Zeit.', 'aber = pos. 0 → NO inversion')}
      ${X('Ich nicht habe Zeit.', 'Ich habe <b>keine</b> Zeit.', 'noun with no article → kein; verb in pos. 2')}
      ${X('Ich spiele gern nicht Tennis.', 'Ich spiele <b>nicht gern</b> Tennis.', 'nicht before gern')}
      ${X('Ich habe nach Berlin gefahren.', 'Ich <b>bin</b> nach Berlin gefahren.', 'movement → Perfekt with sein')}
      ${X('Ich gehe ins Kino heute.', 'Ich gehe <b>heute</b> ins Kino.', 'time before place')}</table>` },

    { id: 'spickzettel', title: '10 · Spickzettel: alles auf einen Blick', html: `
      ${T([
        ['', 'Ich', 'lerne', 'jeden Tag Deutsch', '', '.', 'Aussage'],
        ['', 'Jeden Tag', 'lerne', 'ich Deutsch', '', '.', 'Inversion'],
        ['', 'Was', 'lernst', 'du', '', '?', 'W-Frage'],
        ['', '', 'Lernst', 'du jeden Tag Deutsch', '', '?', 'Ja/Nein-Frage'],
        ['', '', 'Lern', 'jeden Tag Deutsch', '', '!', 'Imperativ'],
        ['', 'Ich', 'möchte', 'jeden Tag Deutsch', 'lernen', '.', 'Modalverb'],
        ['', 'Ich', 'fange', 'heute mit Deutsch', 'an', '.', 'trennbar'],
        ['', 'Ich', 'habe', 'gestern Deutsch', 'gelernt', '.', 'Perfekt'],
        ['aber', 'ich', 'habe', 'heute keine Zeit', '', '.', 'Position 0'],
        ['', 'Dann', 'habe', 'ich Pause', '', '.', 'Adverb pos. 1'],
        ['', 'Ich', 'lerne', 'heute <b>nicht</b>', '', '.', 'Negation'],
      ], { note: true })}
      <p class="tip">Check every sentence in 3 seconds: ① Where is the conjugated verb? (pos. 2 / pos. 1 for questions & Imperativ) ② Is there a 2nd verb part? → end. ③ Is the subject right next to the verb?</p>` },
  ],

  exercises: [
    { type: 'order', title: 'Inversion: beginnen Sie mit dem ersten Wort', items: [
      { words: ['Heute', 'habe', 'ich', 'keine', 'Zeit', '.'], en: 'Today I have no time.' },
      { words: ['Am', 'Wochenende', 'fahren', 'wir', 'nach', 'Hamburg', '.'], en: 'At the weekend we are going to Hamburg.' },
      { words: ['Leider', 'kann', 'ich', 'nicht', 'kommen', '.'], en: 'Unfortunately I can\'t come.' },
      { words: ['Gestern', 'habe', 'ich', 'meine', 'Mutter', 'angerufen', '.'], en: 'Yesterday I called my mother.' },
      { words: ['Um', 'acht', 'Uhr', 'fährt', 'der', 'Zug', 'ab', '.'], en: 'At eight the train leaves.' },
      { words: ['Manchmal', 'gehe', 'ich', 'ins', 'Kino', '.'], en: 'Sometimes I go to the cinema.' },
    ]},
    { type: 'gap', title: 'Schreiben Sie den Satz neu. Beginnen Sie mit dem Wort in Klammern.', items: [
      'Ich spiele am Montag Fußball. → (Am Montag) Am Montag {spiele ich} Fußball.',
      'Wir gehen heute Abend ins Theater. → (Heute Abend) Heute Abend {gehen wir} ins Theater.',
      'Ich habe leider keine Zeit. → (Leider) Leider {habe ich} keine Zeit.',
      'Sie ist gestern nach Wien gefahren. → (Gestern) Gestern {ist sie} nach Wien gefahren.',
      'Er kauft dann noch Brot ein. → (Dann) Dann {kauft er} noch Brot ein.',
      'Ich trinke morgens immer Kaffee. → (Morgens) Morgens {trinke ich} immer Kaffee.',
    ]},
    { type: 'mc', title: 'Position 0 oder Position 1?', items: [
      { q: 'Ich komme gern, ___ ich habe heute keine Zeit.', options: ['aber', 'dann'], a: 0, explain: 'aber + normal word order (ich habe)' },
      { q: 'Zuerst frühstücke ich, ___ fahre ich ins Büro.', options: ['und', 'dann'], a: 1, explain: 'dann + inversion (fahre ich)' },
      { q: 'Ich bleibe zu Hause, ___ ich bin krank.', options: ['denn', 'dann'], a: 0, explain: 'denn + normal order (ich bin)' },
      { q: 'Correct:', options: ['Aber ich habe keine Zeit.', 'Aber habe ich keine Zeit.'], a: 0 },
      { q: 'Correct:', options: ['Dann ich gehe nach Hause.', 'Dann gehe ich nach Hause.'], a: 1 },
      { q: 'Correct:', options: ['Danach habe ich gegessen.', 'Danach ich habe gegessen.'], a: 0 },
    ]},
    { type: 'order', title: 'Satzklammer: Modalverb, trennbar, Perfekt', items: [
      { words: ['Kannst', 'du', 'mich', 'am', 'Bahnhof', 'abholen', '?'], en: 'Can you pick me up at the station?' },
      { words: ['Ich', 'rufe', 'dich', 'morgen', 'an', '.'], en: 'I\'ll call you tomorrow.' },
      { words: ['Wir', 'haben', 'gestern', 'lange', 'gefeiert', '.'], en: 'We celebrated for a long time yesterday.' },
      { words: ['Wann', 'bist', 'du', 'angekommen', '?'], en: 'When did you arrive?' },
      { words: ['Ich', 'möchte', 'heute', 'Abend', 'ins', 'Kino', 'gehen', '.'], en: 'I\'d like to go to the cinema this evening.' },
    ]},
    { type: 'mc', title: 'Wo steht nicht?', items: [
      { q: 'I can\'t come.', options: ['Ich kann nicht kommen.', 'Ich nicht kann kommen.', 'Ich kann kommen nicht.'], a: 0 },
      { q: 'I don\'t know the man.', options: ['Ich nicht kenne den Mann.', 'Ich kenne den Mann nicht.', 'Ich kenne nicht den Mann.'], a: 1, explain: 'Whole-sentence negation → as far back as possible.' },
      { q: 'She doesn\'t live in Cologne.', options: ['Sie wohnt in Köln nicht.', 'Sie wohnt nicht in Köln.'], a: 1, explain: 'nicht before the place' },
      { q: 'I didn\'t see him.', options: ['Ich habe nicht ihn gesehen.', 'Ich habe ihn nicht gesehen.'], a: 1 },
      { q: 'I don\'t like dancing.', options: ['Ich tanze nicht gern.', 'Ich tanze gern nicht.'], a: 0 },
    ]},
    { type: 'mc', title: 'Richtig oder falsch? (Satzbau)', items: [
      { q: 'Heute ich gehe ins Kino.', options: ['richtig', 'falsch'], a: 1, explain: '→ Heute gehe ich ins Kino.' },
      { q: 'Ich habe ein Buch gekauft.', options: ['richtig', 'falsch'], a: 0 },
      { q: 'Ich kann spielen Gitarre.', options: ['richtig', 'falsch'], a: 1, explain: '→ Ich kann Gitarre spielen.' },
      { q: 'Wo wohnst du?', options: ['richtig', 'falsch'], a: 0 },
      { q: 'Ich anrufe dich morgen.', options: ['richtig', 'falsch'], a: 1, explain: '→ Ich rufe dich morgen an.' },
      { q: 'Ich gehe heute ins Kino.', options: ['richtig', 'falsch'], a: 0 },
      { q: 'Ich habe nach Berlin gefahren.', options: ['richtig', 'falsch'], a: 1, explain: '→ Ich bin nach Berlin gefahren.' },
    ]},
    { type: 'build', title: 'Sätze bauen', items: [
      { prompt: 'ich · heute · keine Zeit haben → beginnen mit „Heute"', a: 'Heute habe ich keine Zeit.' },
      { prompt: 'du · mich · morgen · anrufen → Ja/Nein-Frage', a: 'Rufst du mich morgen an?' },
      { prompt: 'wir · am Samstag · nach Berlin · fahren → Perfekt, beginnen mit „Am Samstag"', a: 'Am Samstag sind wir nach Berlin gefahren.' },
      { prompt: 'ich · gut · kochen · können → Aussage', a: 'Ich kann gut kochen.' },
      { prompt: 'ich · gern · kommen · aber · ich · keine Zeit haben', a: 'Ich komme gern, aber ich habe keine Zeit.' },
      { prompt: 'zuerst · ich · frühstücken · dann · ich · zur Uni fahren', a: 'Zuerst frühstücke ich, dann fahre ich zur Uni.' },
    ]},
  ],
};
})();
