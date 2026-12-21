/*
 * Finds the English word in a translation that stands for a card's word, by
 * looking for the card's meanings and their usual endings. When a translation
 * words it differently, nothing is highlighted rather than guessing.
 */
(function () {
  "use strict";
  // base form, then forms that the ending rules cannot produce
  const IRREGULAR = Object.fromEntries(`
be am is are was were been|become became|begin began begun|bite bit bitten|blow blew blown|break broke broken|bring brought
build built|buy bought|catch caught|choose chose chosen|come came|do does did done|draw drew drawn|drink drank drunk
drive drove driven|eat ate eaten|fall fell fallen|feel felt|fight fought|find found|fly flew flown|forget forgot forgotten
freeze froze frozen|get got gotten|give gave given|go goes went gone|grow grew grown|hang hung|have has had|hear heard
hide hid hidden|hold held|keep kept|know knew known|lay laid|lead led|leave left|lend lent|lie lay lain lying|lose lost
make made|mean meant|meet met|pay paid|ride rode ridden|ring rang rung|rise rose risen|run ran|say said|see saw seen
seek sought|sell sold|send sent|shake shook shaken|shine shone|shoot shot|show shown|shut shut|sing sang sung|sink sank sunk
sit sat|sleep slept|speak spoke spoken|spend spent|stand stood|steal stole stolen|swim swam swum|take took taken
teach taught|tear tore torn|tell told|think thought|throw threw thrown|understand understood|wake woke woken|wear wore worn
win won|write wrote written|die died dying|tie tied tying|child children|man men|woman women|person people|foot feet
tooth teeth|leaf leaves|life lives|knife knives|wife wives|mouse mice|good better best|bad worse worst
`.split(/[|\n]/).map(line => line.trim().split(" ")).filter(f => f[0]).map(f => [f[0], f.slice(1)]));

  // words that say too little on their own to be worth marking
  const FILLER = new Set("a an the to be of on in at for with from by up out off one one's oneself something someone somebody sth so as is it not no".split(" "));

  const escape = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  function forms(w) {
    const out = [w, ...(IRREGULAR[w] || [])];
    if (w.length < 2 || !/^[a-z]+$/.test(w)) return out;
    out.push(w + "s", w + "es", w + "ed", w + "d", w + "ing", w + "er", w + "est", w + "r", w + "st", w + "ly");
    if (w.endsWith("e")) out.push(w.slice(0, -1) + "ing");
    if (w.endsWith("y")) for (const end of ["ies", "ied", "ier", "iest", "ily"]) out.push(w.slice(0, -1) + end);
    if (/[^aeiou][aeiou][bdglmnprt]$/.test(w)) for (const end of ["ed", "ing", "er", "est"]) out.push(w + w.slice(-1) + end);
    return out;
  }

  const word = w => "(?:" + forms(w).map(escape).sort((a, b) => b.length - a.length).join("|") + ")";

  // "establishment" and "established" share the root "establish"
  const ENDING = /(ations?|itions?|tions?|sions?|ments?|ances?|ences?|ancy|ency|ities|ity|ness|ively|ive|ously|ous|fully|ful|ables?|ably|ings?|edly|ed|ers?|ors?|als?|ally|ants?|ents?|ly|es|s|y)$/;
  function root(w) {
    const cut = w.replace(ENDING, "");
    return (cut.length >= 4 ? cut : w).replace(/e$/, "");
  }

  function patterns(meaning) {
    const senses = meaning.toLowerCase().replace(/\(.*?\)/g, " ").split(/[,;\/]/)
      .map(s => s.trim().replace(/^(to be|to|be|a|an|the) /, "")).filter(Boolean);
    const whole = [], single = [];
    for (const sense of senses) {
      const parts = sense.split(/\s+/);
      if (parts.length === 1) { if (sense !== "be") whole.push(word(sense)); continue; }
      // a phrase, with its first and last words free to change ending
      whole.push(parts.map((p, i) => i === 0 || i === parts.length - 1 ? word(p) : escape(p)).join("\\s+"));
      const core = parts.filter(p => !FILLER.has(p));
      if (core.length === 1) single.push(word(core[0]));
    }
    return [...whole, ...single];
  }

  // a word in the sentence built on the same root as a one-word meaning
  function sameRoot(sentence, meaning) {
    const roots = new Set(meaning.toLowerCase().replace(/\(.*?\)/g, " ").split(/[,;\/]/)
      .map(s => s.trim().replace(/^(to be|to|be|a|an|the) /, "")).filter(s => /^[a-z]{5,}$/.test(s)).map(root));
    return (sentence.match(/[A-Za-z]+/g) || []).find(w => w.length >= 4 && roots.has(root(w.toLowerCase())));
  }

  /* The first of the card's meanings that appears in the sentence, or null. */
  function find(sentence, meaning) {
    for (const p of patterns(meaning)) {
      const re = new RegExp("(?<![A-Za-z])(" + p + ")(?![A-Za-z])", "i");
      if (re.test(sentence)) return new RegExp(re.source, "gi");
    }
    const kin = sameRoot(sentence, meaning);
    return kin ? new RegExp("(?<![A-Za-z])(" + kin + ")(?![A-Za-z])", "gi") : null;
  }

  const exact = phrase => new RegExp("(?<![A-Za-z])(" + escape(phrase) + ")(?![A-Za-z])", "gi");
  const marked = c => (window.ENGLISH_WORDS || {})[c.id];

  /* For a card's own sentence: the hand-marked words if any, else the meanings. */
  const forCard = c => marked(c) ? exact(marked(c)) : find(c.e, c.m);

  window.English = { find, forCard };
})();
