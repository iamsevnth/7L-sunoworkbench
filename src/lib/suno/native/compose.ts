import { conceptsOf, reconcileMoods } from "../blend.ts";
import { MIN_CHARS, MAX_CHARS, isProseLength, lengthWindow, vocalBudget } from "../limits.ts";
import { phraseExcluded } from "../intent.ts";
import { applyNativeIdentity } from "./identity.ts";
import { applyTempoGenres, hasTempoGenre, inTempoWindow, windowTempo } from "../tempo-genre.ts";
import { allowedDeltas, RELATIONAL, withDropDelta } from "../wording.ts";
import { familyKeys, hasDrops } from "../families.ts";
import { bassMusicLeaks, moodClash, nonEdmBleed } from "../consistency.ts";
import { hashString, mulberry32 } from "../rng.ts";
import { NativeProseParts, NativeRoute, NativeParts, ParsedInput, PromptLength, SonicPlan, VocalPreferences } from "../types.ts";
import { modelProfile, normalizeModelTarget } from "../v6.ts";
import { archetypesFor, selectArchetype } from "./archetypes.ts";
import { GENERAL_SUB, NATIVE_SUBS } from "./catalog.ts";
import { NativeSub } from "./types.ts";

export const NATIVE_MIN = MIN_CHARS;
export const NATIVE_MAX = MAX_CHARS;
/** Target character fill inside each length window. */
const NATIVE_FILL: Record<PromptLength, number> = {
  wild: 375,
  focused: 515,
  expanded: 740,
  tight: 675,
  detailed: 875,
};

const STABILITY_CUES = [
  "consistent vocal timbre from verse to chorus",
  "steady vocal tone across every section",
  "anchored vocal tone through the hook",
];

const subById = (id: string): NativeSub => NATIVE_SUBS.find((s) => s.id === id) ?? GENERAL_SUB;

export interface Hit {
  sub: NativeSub;
  index: number;
  len: number;
  text: string;
}

const NOUN_AFTER = /^\s+(?:percussion|guitars?|hats?|drums?|bass|vocals?|synths?|riffs?|pads?|samples?|kicks?|snares?|loops?|bells?|stabs?|hooks?|chords?|leads?|melod(?:y|ies)|vocal|keys|piano|strings?|chops?)\b/i;

/** Every native sub-genre the brief names, in the order it names them; a sub inside a longer match is dropped. */
export function nativeHits(text: string): Hit[] {
  const lower = text.toLowerCase();
  const hits: Hit[] = [];
  for (const sub of NATIVE_SUBS) {
    const re = new RegExp(sub.match.source, "g");
    if (sub.context && !sub.context(lower)) continue;
    for (const m of lower.matchAll(re)) {
      const index = m.index ?? 0;
      // "folk ballad", "indie anthem": the noun after a genre belongs to the genre.
      const tail = /^\s+(?:ballad|ballads|anthem|anthems|jam|groove|waltz|lullaby|hymn|banger|vibes?)\b/.exec(lower.slice(index + m[0].length));
      const full = tail ? m[0] + tail[0] : m[0];
      // "black metal", "country rock": a modifier right before a one-word genre belongs to it.
      const pre = /(?:black|death|power|nu|glam|speed|symphonic|melodic|math|dream|soft|southern|psychedelic|surf|christian|gothic|goth|chamber|cinematic|dark)\s+$/.exec(lower.slice(0, index));
      const head = pre && !/\s/.test(m[0].trim()) ? pre[0] : "";
      hits.push({ sub, index: index - head.length, len: full.length + head.length, text: head + full });
      break;
    }
  }
  const kept = hits.filter(
    (h) => !hits.some((o) => o !== h && o.len > h.len && h.index >= o.index && h.index + h.len <= o.index + o.len)
  );
  const spans = new Set<string>();
  const unique = kept.filter((h) => {
    const key = `${h.index}:${h.len}`;
    if (spans.has(key)) return false;
    spans.add(key);
    return true;
  });
  unique.sort((a, b) => a.index - b.index);
  return unique.filter((h, i) => i === 0 || !NOUN_AFTER.test(lower.slice(h.index + h.len)));
}

/** True when the ontology genre is one a matched native sub-genre takes over. */
export function nativeCovers(hits: Hit[], genre: { name: string; aliases?: string[] }): boolean {
  const name = genre.name.toLowerCase();
  const spelled = [name, ...(genre.aliases ?? [])];
  return hits.some(
    (h) => (h.sub.claims ?? []).includes(name) || spelled.some((s) => s.length > 2 && h.text.includes(s))
  );
}

const capFirst = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

/** Acronyms keep their capitals when the user's lower-cased words become a label ("ukg dubstep" is "UKG dubstep"). */
const ACRONYMS: [RegExp, string][] = [
  [/\bukg\b/g, "UKG"],
  [/\buk\b/g, "UK"],
  [/\bedm\b/g, "EDM"],
  [/\bnyc\b/g, "NYC"],
  [/\bny\b/g, "NY"],
  [/\bbr\b/g, "BR"],
  [/\bdnb\b/g, "DnB"],
  [/\bd&b\b/g, "D&B"],
  [/\br&b\b/g, "R&B"],
];
export function acronyms(words: string): string {
  return ACRONYMS.reduce((t, [re, to]) => t.replace(re, to), words);
}

/** The user's own genre words, capitalised only at the start so nothing is rewritten. */
export function verbatimLabel(words: string): string {
  return capFirst(acronyms(words.trim()));
}

/** A label in the middle of a sentence: the first letter drops to lower case unless the word is an acronym. */
export function midSentenceLabel(words: string): string {
  const w = acronyms(words.trim());
  return /^[A-Z]{2}/.test(w) ? w : w.charAt(0).toLowerCase() + w.slice(1);
}

/** The label to show for a hit when it differs from the catalog name; undefined when the name already says it. */
export function labelOf(hit: Hit): string | undefined {
  if (hit.sub.keepName) return undefined;
  const text = hit.text.replace(/\s+/g, " ").trim();
  if (text.split(" ").length > 1 || /-/.test(text)) return text.toLowerCase() === hit.sub.name.toLowerCase() ? undefined : text;
  return hit.sub.keepWords && text.toLowerCase() !== hit.sub.name.toLowerCase() ? text : undefined;
}

/* ------------------------------------------------------------------------------------------ */
/* Plan                                                                                        */
/* ------------------------------------------------------------------------------------------ */

const VOCAL_WORD = /\bvocal|\bsing\w*|\bchoir|\bvoice|\blyric|\brap(?:s|per|ping)?\b|\bad-?libs?\b|\bchants?\b|\bshouts?\b|\bchops?\b|\bhook phrase/i;

function shuffled<T>(rng: () => number, items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function uniq(items: string[]): string[] {
  const seen = new Set<string>();
  return items.filter((i) => {
    const k = i.toLowerCase();
    if (!i || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/** A phrase the brief wrote must not carry a second tempo, or the prompt would contradict itself. */
const stripBpm = (s: string) => s.replace(/\b\d{2,3}\s*BPM\b/gi, "").replace(/\s{2,}/g, " ").trim();

function voiceOf(v: VocalPreferences | undefined): string {
  if (!v) return "";
  if (v.briefVoice) return v.briefVoice;
  return [v.timbre, v.presentation && v.presentation !== "lead" ? v.presentation : undefined, v.register]
    .filter(Boolean)
    .join(" ");
}

const isRapStyle = (v?: VocalPreferences) => !!v?.style && /rap/.test(v.style);

/** Mood words a brief uses that the shared mood list lacks; read straight from the brief's own text. */
const NATIVE_MOODS = [
  "calm", "mellow", "chill", "relaxed", "peaceful", "serene", "dreamy", "cozy", "wistful", "tender", "gentle", "playful", "bright",
  "happy", "joyful", "sad", "lonely", "romantic", "hopeful", "groovy", "funky", "sunny", "laid-back", "smooth", "hazy", "ethereal",
  "focused", "rebellious", "frantic", "powerful", "gloomy", "haunting", "sleepy", "breezy", "cheerful", "carefree",
];
const CALM_WORDS = new Set(["calm", "mellow", "chill", "relaxed", "peaceful", "serene", "gentle", "tender", "cozy", "sleepy", "breezy", "dreamy", "intimate", "restrained", "reflective", "warm"]);
const HARSH_WORDS = new Set(["aggressive", "dark", "menacing", "gritty", "heavy", "explosive", "frantic", "raw", "energetic", "hype", "powerful", "intense", "relentless", "brutal"]);

const article = (word: string) => (/^(?:[aio]|e(?!u)|u(?![snl]i|[ts]e|ni))/i.test(word) ? "an" : "a");

function moodsOf(parsed: ParsedInput, instrumentPhrases: string[], genreWords = ""): string[] {
  const text = parsed.raw.toLowerCase();
  const found = new Map<string, number>();
  for (const m of [...parsed.moods, ...NATIVE_MOODS]) {
    const at = text.search(new RegExp(`(?:^|[^a-z0-9-])${m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:$|[^a-z0-9-])`));
    if (at >= 0 || parsed.moods.includes(m)) found.set(m, at >= 0 ? at : 9999);
  }
  // "warm Rhodes" describes an instrument, not the record's mood.
  const own = (m: string) => instrumentPhrases.some((p) => new RegExp(`\\b${m}\\b`).test(p));
  // "heavy metal" and "dark ambient" already say it; the mood slot goes to a different word.
  const inGenre = (m: string) => new RegExp(`\\b${m}\\b`).test(genreWords.toLowerCase());
  return [...found.entries()].sort((x, y) => x[1] - y[1]).map(([m]) => m).filter((m) => !own(m) && !inGenre(m));
}

/** One readable mood phrase; a calm word beside a harsh one becomes "calm with an aggressive edge". */
function moodPhraseOf(moods: string[], fallback: string[]): { phrase: string; primary: string } {
  if (!moods.length) return { phrase: fallback.slice(0, 2).join(" and "), primary: fallback[0] };
  const calm = moods.filter((m) => CALM_WORDS.has(m));
  const harsh = moods.filter((m) => HARSH_WORDS.has(m));
  if (calm.length && harsh.length) {
    const calmFirst = moods.indexOf(calm[0]) <= moods.indexOf(harsh[0]);
    const [lead, edge] = calmFirst ? [calm[0], harsh[0]] : [harsh[0], calm[0]];
    const rest = moods.filter((m) => m !== lead && m !== edge && !CALM_WORDS.has(m) && !HARSH_WORDS.has(m)).slice(0, 1);
    return { phrase: `${[...rest, lead].join(" and ")} with ${article(edge)} ${edge} edge`, primary: lead };
  }
  const reconciled = reconcileMoods(moods.slice(0, 3));
  const lead = moods.slice(0, 3);
  const phrase = reconciled && !/ edge$/.test(reconciled.phrase) ? reconciled.phrase : lead.length > 1 ? `${lead.slice(0, -1).join(", ")} and ${lead[lead.length - 1]}` : lead[0];
  return { phrase, primary: reconciled?.primary ?? lead[0] };
}

const wordsOf = (s: string) => new Set(s.toLowerCase().match(/[a-z]+/g) ?? []);

const VOCAL_DELIVERY_RE = /\b(?:shouted|screamed|growled|raspy|husky|breathy|airy|smoky|whispered|belted|crooned|falsetto|gritty|raw|soulful|operatic|gravelly|twangy|sweet|silky|soft|hushed|powerful|nasal)\b/g;

const RAP_KIND: Record<string, string> = {
  rap: "rap vocal",
  "talk-rap": "talk-rap vocal",
  "melodic-rap": "sung-rap vocal",
  "sung-rap": "sung-rap vocal",
  "sing-rap": "sung-rap vocal",
  "autotuned-rap": "autotuned rap vocal",
  "mumble-rap": "mumble rap vocal",
  "soundcloud-rap": "mumble rap vocal",
  "lyrical-rap": "lyrical rap vocal",
};

/** The vocal style a brief gets: its own, "sung" when it names a voice but no style, else the genre's default. */
function styleOf(v: VocalPreferences | undefined, fallback: string | undefined): string | undefined {
  const asked = !!(v && (v.style || v.presentation || v.timbre || v.briefVoice || v.register));
  return v?.style ?? (asked ? "sung" : fallback);
}

function vocalLine(parsed: ParsedInput, approaches: string[], instrumental: boolean, fallbackStyle?: string, budget = Infinity): string {
  if (instrumental) return "";
  const v = parsed.vocals;
  const voice = voiceOf(v);
  const style = styleOf(v, fallbackStyle);
  const kind = style && RAP_KIND[style] ? RAP_KIND[style] : style === "chops" ? "vocal chops" : "lead vocal";
  const subject = voice ? `${voice} ${kind}` : kind;
  // Only descriptors the brief itself wrote; the parser also plans extras the user never asked for.
  const brief = parsed.raw.toLowerCase();
  // Vocal delivery words the brief wrote that the parser may not list as descriptors ("shouted", "raspy").
  const spoken = (brief.match(VOCAL_DELIVERY_RE) ?? []).filter((w) => !voice.toLowerCase().includes(w));
  const ownAll = [...(v?.descriptors ?? []), ...spoken].filter((d, i, all) => all.indexOf(d) === i).filter((d) => brief.includes(d.toLowerCase()) && !voice.toLowerCase().includes(d.toLowerCase()));
  // Effects the brief wrote ("slapback delay", "light autotune") stay in the vocal line, in the brief's order.
  const processingAll = (v?.processing ?? []).filter((x) => brief.includes(x.toLowerCase().split(/[\s-]+/)[0].slice(0, 6)));
  // A brief that describes the voice at length gets a longer vocal line; otherwise one short clause.
  const detailed = new Set([v?.register, v?.timbre, v?.delivery, ...ownAll, ...processingAll].filter(Boolean)).size >= 4 || (v?.rawDescription?.trim().split(/\s+/).length ?? 0) >= 10;
  const own = ownAll.slice(0, detailed ? 3 : 2);
  const processing = processingAll.filter((x) => !own.some((o) => o.toLowerCase().includes(x.toLowerCase().split(/[\s-]+/)[0].slice(0, 6)))).slice(0, detailed ? 3 : v?.processingFromBrief ? 1 : processingAll.length ? 1 : 0);
  const taken = wordsOf([subject, ...own, ...processing].join(" "));
  const rawApproach = approaches.find((a) => ![...wordsOf(a)].some((w) => w.length > 3 && taken.has(w))) ?? approaches[0];
  const approach =
    kind === "vocal chops" && rawApproach
      ? rawApproach.replace(/\b(?:vocal[- ]chops?|chopped vocal)\b/gi, "chopped hooks")
      : rawApproach;
  // Over the vocal share: the planned approach goes first, then the brief's own
  // descriptors from the last, and the effects the brief asked for ("light autotune") go last of all.
  const kept = { own: [...own], processing: [...processing], approach: own.length || processing.length ? "" : approach };
  const line = () => [subject, ...kept.own, ...kept.processing, kept.approach].filter(Boolean).join(", ");
  if (line().length > budget) kept.approach = "";
  while (line().length > budget && kept.own.length) kept.own.pop();
  while (line().length > budget && kept.processing.length > 1) kept.processing.pop();
  return line();
}

const PROPER: [RegExp, string][] = [[/\brhodes\b/gi, "Rhodes"], [/\bwurlitzer\b/gi, "Wurlitzer"], [/\bhammond\b/gi, "Hammond"], [/\bfender\b/gi, "Fender"]];
const proper = (s: string) => PROPER.reduce((t, [re, to]) => t.replace(re, to), s);

/** Drops phrases that name a sound already named earlier ("Rhodes" lead then "Rhodes electric piano" extra). */
/** Only one mix phrase may talk about the master: "loud limited master; loud glossy master" says the same thing twice. */
function oneMaster(list: string[]): string[] {
  let seen = false;
  return list.filter((x) => {
    if (!/\bmaster(?:ing)?\b/i.test(x)) return true;
    if (seen) return false;
    seen = true;
    return true;
  });
}

/** Drops a phrase whose words are all inside an earlier phrase ("pitched vocal ad-libs" then "pitched vocal ad-lib layers"). */
function nearDistinct(items: string[]): string[] {
  const FILLER = new Set(["layer", "hit", "fx", "effect", "and", "with", "the", "of"]);
  const stems = (x: string) => new Set(x.toLowerCase().split(/[^a-z0-9]+/).map((w) => w.replace(/s$/, "")).filter((w) => w.length > 1 && !FILLER.has(w)));
  const kept: { text: string; words: Set<string> }[] = [];
  for (const item of items) {
    const words = stems(item);
    const dup = kept.some((k) => [...words].every((w) => k.words.has(w)) || [...k.words].every((w) => words.has(w)));
    if (!dup) kept.push({ text: item, words });
  }
  return kept.map((k) => k.text);
}

function distinct(lists: string[][]): string[][] {
  const seen = new Set<string>();
  return lists.map((list) => {
    const out: string[] = [];
    list.forEach((phrase, i) => {
      const concepts = conceptsOf(phrase);
      const lower = phrase.toLowerCase();
      const dupText = out.some((o) => o.toLowerCase().includes(lower) || lower.includes(o.toLowerCase()));
      const redundant = concepts.size > 0 && [...concepts].every((c) => seen.has(c));
      if (dupText || (redundant && i > 0)) return;
      out.push(phrase);
      concepts.forEach((c) => seen.add(c));
    });
    return out;
  });
}

/** Drops trailing comma parts of the vocal line, then trailing words, until it fits the budget. */
function fitVocal(line: string, budget: number): string {
  if (line.length <= budget) return line;
  const parts = line.split(/,\s*/);
  while (parts.length > 1 && parts.join(", ").length > budget) parts.pop();
  let out = parts.join(", ");
  if (out.length > budget) {
    const words = out.split(/\s+/);
    while (words.length > 2 && words.join(" ").length > budget) words.pop();
    out = words.join(" ");
  }
  return out;
}

function nativeDetail(v: ParsedInput["vocals"]): "compact" | "detailed" {
  if (!v) return "compact";
  const traits = new Set([v.register, v.timbre, v.delivery, v.language, ...(v.descriptors ?? []), ...(v.processing ?? [])].filter(Boolean));
  return traits.size >= 4 || (v.rawDescription?.trim().split(/\s+/).length ?? 0) >= 10 ? "detailed" : "compact";
}

export function buildNativePlan(
  parsed: ParsedInput,
  seed: number,
  opts: { variantIndex?: number; diversityRank?: number; attempt?: number; baseSeed?: number } = {}
): SonicPlan {
  const route = parsed.native as NativeRoute;
  const primary = subById(route.primary);
  const secondary = route.secondary ? subById(route.secondary) : undefined;
  const tertiary = route.tertiary ? subById(route.tertiary) : undefined;
  const rng = mulberry32(seed ^ hashString(`${route.primary}|${route.secondary ?? ""}|${route.tertiary ?? ""}|${opts.variantIndex ?? 0}`));
  const rankOffset = (opts.diversityRank ?? 0) + (opts.attempt ?? 0);
  const modelTarget = normalizeModelTarget(parsed.modelTarget);
  const profile = modelProfile(modelTarget);
  const effectiveLength: PromptLength = parsed.length ?? profile.defaultLength;

  const instrumental =
    parsed.instrumental ||
    parsed.vocals?.present === false ||
    (!parsed.vocals?.present && !parsed.vocals?.presentation && !parsed.vocals?.style && primary.vocal === "none");

  let bpm = Math.round(
    parsed.bpm ?? (() => {
      const [lo, hi, mid] = primary.bpm;
      const jitter = (rng() - 0.5) * 0.4 * (hi - lo);
      // Ballads, lullabies and waltzes sit at the slow end of the genre's range.
      const slow = /\b(?:ballad|lullaby|waltz)\b/i.test(parsed.raw) ? lo + (mid - lo) * 0.4 : mid;
      return Math.min(hi, Math.max(lo, slow + jitter * (slow === mid ? 1 : 0.5)));
    })()
  );

  // A tempo-named genre ("UKG dubstep", "140 Bass") sets a tempo inside 135–145; siblings vary inside it.
  const tempoNamed = hasTempoGenre([route.labels?.primary, route.labels?.secondary, route.labels?.tertiary, route.verbatim, primary.name, secondary?.name, tertiary?.name]);
  if (tempoNamed && parsed.bpm == null) bpm = windowTempo(opts.diversityRank ?? opts.variantIndex ?? 0, rng);

  const allowedWords = [parsed.raw, primary.name, secondary?.name, tertiary?.name,
    primary.allow, secondary?.allow, tertiary?.allow].filter(Boolean).join(" ");
  const dancehall = route.primary === "reggae-dancehall";

  const filterPool = (items: string[], allowVocal = false): string[] => {
    const clean = items.filter((x) => {
      if (!x || phraseExcluded(x, parsed.exclusions)) return false;
      if (primary.edm && nonEdmBleed(x, allowedWords).length > 0) return false;
      if (!primary.edm && bassMusicLeaks(x, allowedWords, dancehall).length > 0) return false;
      if (instrumental && !allowVocal && VOCAL_WORD.test(x)) return false;
      return true;
    });
    return uniq(clean);
  };

  // Select a distinct sonic lineage (archetype) per variation rank using a stable batch seed
  // so sibling variants 0..N-1 always walk distinct lineages before wrapping.
  const lineagePoolSize = Math.max(1, archetypesFor(route.primary).length);
  const baseRank = opts.diversityRank ?? opts.variantIndex ?? 0;
  const attemptShift = (opts.attempt ?? 0) > 4 ? (opts.attempt ?? 0) - 4 : 0;
  const archRank = baseRank + attemptShift;
  const archSeed = opts.baseSeed ?? hashString(`${parsed.raw}|${route.primary}`);
  const archetype = selectArchetype(route.primary, parsed, archRank, archSeed);
  const subRot = Math.floor(archRank / lineagePoolSize) + (opts.attempt ?? 0);
  const rotArch = (items: string[], allowVocal = false) => {
    const ok = filterPool(items, allowVocal);
    return ok.length > 1 ? rotate(ok, subRot) : ok;
  };

  const archPocket = rotArch(archetype.pocket);
  const archVerse = rotArch(archetype.verseMotion);
  const archLift = rotArch(archetype.liftAction);
  const archLead = rotArch(archetype.leadAction);
  const archBass = rotArch(archetype.bassAction);
  const archVocal = rotArch(archetype.vocalDelivery, true);
  const archMix = rotArch(archetype.mixSpace);

  const bank = (key: keyof NativeSub): string[] => {
    const p = (primary[key] as string[] | undefined) ?? [];
    // A non-EDM secondary (pop, folk) never lends phrases to a bass or rap record.
    const lends = secondary && (!primary.edm || secondary.edm);
    const s = lends ? ((secondary[key] as string[] | undefined) ?? []) : [];
    // Secondary genre flavors the pool but the primary's phrases come first.
    const sp = shuffled(rng, p);
    const ss = shuffled(rng, s).slice(0, 2);
    const t = tertiary && primary.edm && tertiary.edm ? ((tertiary[key] as string[] | undefined) ?? []) : [];
    const tt = shuffled(rng, t).slice(0, 1);
    // A bass or rap blend weaves the second genre in from the second phrase on, so both worlds are audible.
    const woven = primary.edm && ss.length ? [sp[0], ss[0], tt[0], sp[1], ss[1], ...sp.slice(2)].filter((x): x is string => !!x) : [...sp, ...ss];
    const pool = uniq(woven);
    // The existing v5 bleed rule must govern *which* native phrases are eligible,
    // not only reject a completed prompt after the fact.
    const withoutExclusions = pool.filter((x) => !phraseExcluded(x, parsed.exclusions) &&
      (!primary.edm || nonEdmBleed(x, allowedWords).length === 0));
    const allowed = instrumental ? withoutExclusions.filter((x) => !VOCAL_WORD.test(x)) : withoutExclusions;
    // Rotate so sibling variants lead with different phrases even when the shuffles collide.
    const rot = allowed.length ? rankOffset % Math.min(allowed.length, p.length || allowed.length) : 0;
    return [...allowed.slice(rot), ...allowed.slice(0, rot)];
  };

  const briefTextures = (parsed.textures ?? []).map(stripBpm);
  const scenes = (parsed.scenes ?? []).filter((s) => !briefTextures.some((t) => t.includes(s)));
  const instrumentPhrases = (parsed.instrumentPhrases ?? []).map(stripBpm);

  const leadBank = bank("leads");
  // A bass or rap record keeps the instruments the brief names (hand percussion, strings, piano) beside its own leads.
  const NAMED_KEEP = /^(?:guitar|strings|piano|Rhodes electric piano|brass|flute|saxophone|harp|organ|hand percussion|chopped sample|mallets|bells)$/;
  const namedInstruments = primary.edm ? (parsed.explicitInstruments ?? []).filter((i) => NAMED_KEEP.test(i)).map((i) => (i === "chopped sample" ? "chopped sample hits" : i)) : [];
  const userLeads = instrumentPhrases.length ? instrumentPhrases.slice(0, 3) : namedInstruments.slice(0, 2);
  const leads = instrumentPhrases.length
    ? instrumentPhrases.slice(0, 3)
    : uniq([...namedInstruments.slice(0, 2), ...archLead, ...leadBank]).slice(0, 4);

  const genreWords = [route.labels?.primary, route.labels?.secondary, primary.name, route.verbatim].filter(Boolean).join(" ");
  const moodList = moodsOf(parsed, instrumentPhrases, genreWords);
  const mood = moodPhraseOf(moodList, primary.moods.filter((m) => !new RegExp(`\\b${m}\\b`, "i").test(genreWords)));
  const moodPhrase = mood.phrase;
  const moodPrimary = mood.primary;

  const userDrums = [...parsed.drumHints, ...parsed.grooveHints.map((g) => `${g} groove`)].map(stripBpm);
  const userBass = parsed.bassHints.map(stripBpm);
  const userHarmony = parsed.harmonyHints.map(stripBpm);
  const userMix = parsed.mixHints.map(stripBpm);
  const userArr = parsed.arrangementHints.map(stripBpm);
  const userDesign = parsed.soundDesignHints.map(stripBpm);

  const primaryName = route.labels?.primary ? verbatimLabel(route.labels.primary) : primary.name;
  const secondaryName = route.labels?.secondary ? midSentenceLabel(route.labels.secondary) : secondary ? midSentenceLabel(secondary.name) : undefined;
  const tertiaryName = route.labels?.tertiary ? midSentenceLabel(route.labels.tertiary) : tertiary ? midSentenceLabel(tertiary.name) : undefined;
  const genreLabel = route.verbatim
    ? secondary
      ? `${verbatimLabel(route.verbatim)} meets ${midSentenceLabel(primaryName)}`
      : verbatimLabel(route.verbatim)
    : primary.id === "general"
      ? ""
      : secondary
        ? `${primaryName} with ${secondaryName}${tertiaryName ? ` and ${tertiaryName}` : ""} influences`
        : primaryName;

  const vocalStyle = styleOf(parsed.vocals, primary.vocalStyle);
  const isRapVocal = !!(vocalStyle && RAP_KIND[vocalStyle]);
  const baseApproaches = isRapVocal && (primary.rapVocals?.length || secondary?.rapVocals?.length) ? bank("rapVocals") : bank("vocals");
  const approaches = isRapVocal ? baseApproaches : uniq([...archVocal, ...baseApproaches]);
  // The vocal clause ("with <vocal line>") keeps within its share of the prompt.
  const budget = vocalBudget(effectiveLength) - "with ".length;
  let vocalSentence = fitVocal(proper(vocalLine(parsed, approaches, instrumental, primary.vocalStyle, budget)), budget);
  // v6.1 Pro adds a concise vocal-stability anchor for sung/rap leads when it fits strictly within budget.
  if (
    profile.includeVocalStability &&
    !instrumental &&
    vocalSentence &&
    vocalStyle !== "chops" &&
    (effectiveLength === "focused" || effectiveLength === "expanded")
  ) {
    const cue = STABILITY_CUES[Math.abs(rankOffset) % STABILITY_CUES.length];
    const withCue = `${vocalSentence}, ${cue}`;
    if (withCue.length <= budget && !phraseExcluded(cue, parsed.exclusions)) {
      vocalSentence = withCue;
    }
  }
  // A bass-music brief that already has "vocal chops" in its vocal line does not get them again as sound design.
  const noRepeatChops = (list: string[]) => (primary.edm && /\bchop/i.test(vocalSentence) ? list.filter((x) => !/\bchop/i.test(x)) : list);
  const [dLeads, dDrums, dBass, dHarmony, dTextures, dExtras] = distinct([
    leads,
    uniq([...userDrums, ...bank("drums")]),
    uniq([...userBass, ...bank("bass")]),
    uniq([...userHarmony, ...bank("harmony")]),
    uniq([...briefTextures, ...userDesign, ...noRepeatChops(bank("textures"))]),
    uniq(noRepeatChops(bank("extras"))),
  ]);
  // A supporting bass or rap genre's signature rhythm joins the primary's first drum phrase, so the blend is audible
  // even when the drum line only has room for one phrase.
  const signatures = [secondary, tertiary].filter((x): x is NativeSub => !!x && !!x.edm && !!primary.edm && !!x.signature).map((x) => x.signature as string);
  const withSignatures = (drums: string[]) => {
    if (!signatures.length || !drums.length) return drums;
    const [first, ...rest] = drums;
    return uniq([`${first} plus ${signatures[0]}`, ...signatures.slice(1), ...rest]);
  };

  const sections: Record<string, string[]> = {
    leads: dLeads.map(proper),
    vocal: [vocalSentence].filter(Boolean),
    drums: dDrums,
    bass: dBass,
    harmony: dHarmony,
    textures: dTextures,
    extras: dExtras,
    era: bank("eras"),
    arrangement: uniq([...userArr, ...bank("arrangement")]),
    mix: oneMaster(uniq([...userMix, ...noRepeatChops(bank("mix"))])),
    ending: noRepeatChops(bank("endings")),
  };

  const identity = applyNativeIdentity(primary, sections, parsed, opts.diversityRank ?? opts.variantIndex ?? 0, parsed.variationMode ?? "precision");
  Object.assign(sections, identity.sections);

  // Layer the chosen sonic lineage's active clauses ahead of generic catalog entries, while keeping
  // every user-supplied brief hint first and preserving supporting-genre rhythmic signatures.
  if (!userDrums.length && archPocket.length) sections.drums = uniq([...archPocket, ...sections.drums]);
  sections.drums = withSignatures(sections.drums);
  if (!userBass.length && archBass.length) sections.bass = uniq([...archBass, ...sections.bass]);
  if (!userMix.length && archMix.length) sections.mix = oneMaster(uniq([...archMix, ...sections.mix]));
  if (!userArr.length && archLift.length) sections.arrangement = uniq([...archLift, ...sections.arrangement]);

  const prose: NativeProseParts = {
    pocket: archPocket,
    verseMotion: archVerse,
    liftAction: archLift,
    leadAction: archLead,
    bassAction: archBass,
    vocalDelivery: archVocal,
    mixSpace: archMix,
    userLeads: userLeads.map(proper),
    userDrums,
    userBass,
    userHarmony,
    userArrangement: userArr,
    userMix,
  };

  const parts: NativeParts = {
    genreLabel,
    sections,
    scenes,
    textures: briefTextures,
    edm: !!primary.edm,
    allow: [primary.allow, secondary?.allow, tertiary?.allow].filter(Boolean).join(" ") || undefined,
    headings: primary.headings ?? (primary.edm ? { bass: "Bass design and chords", textures: "Sound design" } : undefined),
    archetypeId: archetype.id,
    archetypeLabel: archetype.label,
    prose,
  };
  const key = parsed.key;

  const anchors = uniq([
    `${bpm} BPM`,
    genreLabel,
    ...(route.verbatim ? [route.verbatim] : []),
    ...scenes,
    ...briefTextures,
    ...instrumentPhrases,
    ...moodList.filter((m) => moodPhrase.includes(m)),
    ...(key ? [key] : []),
    ...(instrumental ? ["instrumental"] : []),
  ]);

  const vocals: VocalPreferences = { ...(parsed.vocals ?? {}) };
  if (instrumental) vocals.present = false;
  else {
    if (vocals.present === undefined) vocals.present = true;
    vocals.style ??= (styleOf(parsed.vocals, primary.vocalStyle) as VocalPreferences["style"]) ?? "sung";
    vocals.detail ??= nativeDetail(parsed.vocals);
  }

  const recipeId = hashString(
    [route.primary, route.secondary, modelTarget, archetype.id, leads[0], sections.vocal[0], sections.drums[0], sections.bass[0], sections.arrangement[0], sections.mix[0]].join("|")
  ).toString(36);

  return {
    bpm,
    key,
    meter: parsed.meter,
    exclusions: parsed.exclusions,
    arrangementCues: parsed.arrangementCues,
    variationMode: parsed.variationMode,
    sonicIdentity: identity.identity.label,
    archetypeId: archetype.id,
    archetypeLabel: archetype.label,
    modelTarget,
    primaryGenre: genreLabel || "Original",
    secondaryGenre: secondary?.name,
    accentGenre: tertiary?.name,
    donors: {},
    moodPrimary,
    moodPhrase,
    bpmNotes: parsed.genreNotes?.filter((n) => /BPM/.test(n)),
    atmosphere: scenes,
    metricFeel: primary.feel,
    groove: parsed.grooveHints,
    drums: sections.drums,
    bass: sections.bass,
    bassBehavior: [],
    harmony: sections.harmony,
    melody: leads,
    instruments: uniq([...instrumentPhrases, ...leads]),
    vocals,
    arrangement: sections.arrangement,
    soundDesign: sections.textures,
    mix: sections.mix,
    master: [],
    titlePhrase: [primary.name, archetype.label, moodPrimary].filter(Boolean).join(" "),
    anchors,
    recipeId,
    briefText: parsed.raw,
    native: parts,
    scenes,
    textures: briefTextures,
    variantAxes: [`lineage: ${archetype.label}`, "groove & contrast", "lead & mix"],
    seed,
    tempoGenre: tempoNamed && inTempoWindow(bpm),
    length: effectiveLength,
  };
}

/* ------------------------------------------------------------------------------------------ */
/* Render                                                                                      */
/* ------------------------------------------------------------------------------------------ */

const take = (list: string[] | undefined, n: number): string[] => (list ?? []).slice(0, Math.max(0, n));
const lowerFirst = (s: string) => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const sentence = (s: string) => `${s.replace(/[.;,\s]+$/g, "")}.`;

/** "a, b and c" for short phrases; semicolons when a phrase already carries "and" or a comma. */
function listOf(items: string[]): string {
  const list = uniq(items);
  if (list.length <= 1) return list[0] ?? "";
  if (list.some((i) => /\band\b|,/.test(i))) return list.join("; ");
  return `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}`;
}

/** How many phrases of each section the prompt carries; the renderer grows these one step at a time. */
interface Detail {
  leads: number;
  drums: number;
  bass: number;
  harmony: number;
  textures: number;
  extras: number;
  era: number;
  mix: number;
  arrangement: number;
  ending: number;
}

/** Order in which detail is added until the prompt reaches the window; most useful first. */
const GROW: (keyof Detail)[] = [
  "arrangement", "era", "textures", "mix", "extras", "ending", "harmony", "leads", "textures", "extras", "mix", "leads", "textures",
];

/** Rotates a list by `by` places: the same phrases in a different order. */
const rotate = (list: string[], by: number) => (list.length > 1 ? [...list.slice(by % list.length), ...list.slice(0, by % list.length)] : list);

/** Sentence frames the Rephrase button cycles through; frame 0 is the original wording. */
const LEAD_FRAMES = [
  (leads: string, vocal: string) => (vocal ? `Led by ${leads}, with ${vocal}` : `Fully instrumental, led by ${leads}`),
  (leads: string, vocal: string) => (vocal ? `Driven by ${leads}, with ${vocal}` : `Fully instrumental, driven by ${leads}`),
  (leads: string, vocal: string) => (vocal ? `Built on ${leads}, with ${vocal}` : `Fully instrumental, built on ${leads}`),
  (leads: string, vocal: string) => (vocal ? `Centered on ${leads}, with ${vocal}` : `Fully instrumental, centered on ${leads}`),
];
const DRUM_HEADINGS = ["Drums", "Groove", "Rhythm", "Beats"];
const PRODUCTION_HEADINGS = ["Production", "Mix", "Mix tone", "Mix style"];

function openingSentence(plan: SonicPlan, n: NativeParts): string {
  // A genre name that carries the tempo ("137 UKG Dubstep") replaces "at 137 BPM"; a label that already
  // says "with" takes the mood after a comma so the opening never reads "with ... with".
  const carried = !!plan.tempoGenre && /\bwith\b/i.test(n.genreLabel);
  const mood = plan.moodPhrase ? (carried ? `, ${article(plan.moodPhrase)} ${plan.moodPhrase} mood throughout` : ` with ${article(plan.moodPhrase)} ${plan.moodPhrase} mood`) : "";
  const scene = n.scenes.length ? `, evoking ${article(n.scenes[0])} ${listOf(n.scenes)} atmosphere` : "";
  const key = plan.key ? ` in ${plan.key}` : "";
  const meter = plan.meter ? `, ${plan.meter}` : "";
  const head = n.genreLabel ? `${n.genreLabel} at ${plan.bpm} BPM${meter}${key}` : `${plan.bpm} BPM${meter}${key}`;
  return sentence(`${head}${mood}${scene}`);
}

/* ------------------------------------------------------------------------------------------ */
/* v6.1 / v6.1-Wild Verb-Driven Prose Renderer (Wild 280–460 & Focused 400–600)               */
/* ------------------------------------------------------------------------------------------ */

interface ProseDetail {
  includeVerse: boolean;
  includeLift: boolean;
  includeHarmony: boolean;
  includeTextures: boolean;
  includeMix: boolean;
  includeEra: boolean;
  includeEnding: boolean;
  compactInst: boolean;
  compactLead: boolean;
  extraTextures: number;
}

const PROSE_GROOVE_FRAMES = [
  (pocket: string, lead: string, bass: string, isClause: boolean) =>
    isClause
      ? `Built on ${pocket}, where ${lead}${bass ? `, while ${bass}` : ""}`
      : `Built on ${pocket}, led by ${lead}${bass ? `, while ${bass}` : ""}`,
  (pocket: string, lead: string, bass: string, isClause: boolean) =>
    isClause
      ? `Anchored by ${pocket}; ${lead}${bass ? `, as ${bass}` : ""}`
      : `Anchored by ${pocket}, with ${lead}${bass ? `, as ${bass}` : ""}`,
  (pocket: string, lead: string, bass: string, isClause: boolean) =>
    isClause
      ? `Driven by ${pocket}; ${lead}${bass ? `, while ${bass}` : ""}`
      : `Driven by ${pocket}, featuring ${lead}${bass ? `, while ${bass}` : ""}`,
  (pocket: string, lead: string, bass: string, isClause: boolean) =>
    isClause
      ? `Grounded in ${pocket}; ${lead}${bass ? `, as ${bass}` : ""}`
      : `Grounded in ${pocket}, centering ${lead}${bass ? `, as ${bass}` : ""}`,
  (pocket: string, lead: string, bass: string, isClause: boolean) =>
    isClause
      ? `Centered on ${pocket}; ${lead}${bass ? `, while ${bass}` : ""}`
      : `Centered on ${pocket}, led by ${lead}${bass ? `, while ${bass}` : ""}`,
];

const PROSE_POCKET_ONLY_FRAMES = [
  (pocket: string, bass: string) => (bass ? `Built on ${pocket}, while ${bass}` : `Built on ${pocket}`),
  (pocket: string, bass: string) => (bass ? `Anchored by ${pocket}, as ${bass}` : `Anchored by ${pocket}`),
  (pocket: string, bass: string) => (bass ? `Driven by ${pocket}, while ${bass}` : `Driven by ${pocket}`),
  (pocket: string, bass: string) => (bass ? `Grounded in ${pocket}, as ${bass}` : `Grounded in ${pocket}`),
  (pocket: string, bass: string) => (bass ? `Centered on ${pocket}, while ${bass}` : `Centered on ${pocket}`),
];

const PROSE_CONTRAST_FRAMES = [
  (verse: string, lift: string) => `${capFirst(verse)}, then ${lift}`,
  (verse: string, lift: string) => `Open with ${verse} before ${lift}`,
  (verse: string, lift: string) => `${capFirst(verse)}, opening as ${lift}`,
  (verse: string, lift: string) => `${capFirst(verse)}, lifting as ${lift}`,
];

const PROSE_VOCAL_FRAMES = [
  (vocal: string) => (/^vocal\b/i.test(vocal) ? `Topline features ${vocal}` : `Vocals feature ${vocal}`),
  (vocal: string) => `Delivered as ${vocal}`,
  (vocal: string) => (/^vocal\b/i.test(vocal) ? `Centered on ${vocal}` : `Fronted by ${vocal}`),
  (vocal: string) => `Carried by ${vocal}`,
];

const PROSE_INST_FRAMES = [
  (lead: string) => `Strictly instrumental, letting ${lead} carry the melodic focus`,
  (lead: string) => `Purely instrumental, with ${lead} leading the topline`,
  (lead: string) => `Fully instrumental, centered on ${lead}`,
  (lead: string) => `Instrumental throughout, keeping ${lead} forward`,
];

const PROSE_INST_SHORT = [
  "Strictly instrumental",
  "Purely instrumental",
  "Fully instrumental",
  "Instrumental throughout",
];

const PROSE_MIX_FRAMES = [
  (mix: string) => `Mix prioritizes ${mix}`,
  (mix: string) => `Mixed for ${mix}`,
  (mix: string) => `Mix leans on ${mix}`,
  (mix: string) => `Mix focuses on ${mix}`,
  (mix: string) => `Balanced for ${mix}`,
];

function composeProse(plan: SonicPlan, d: ProseDetail, wording = 0): string {
  const n = plan.native as NativeParts;
  const s = n.sections;
  const p = n.prose;
  const frame = wording % 4;
  const gFrame = wording % PROSE_GROOVE_FRAMES.length;
  const mFrame = wording % PROSE_MIX_FRAMES.length;
  const out: string[] = [openingSentence(plan, n)];

  const pocket = s.drums[0] ?? p?.pocket[0] ?? "";
  // User-named instruments always stay verbatim in the lead role.
  const userLeadText = p?.userLeads.length ? listOf(p.userLeads) : "";
  const lead = userLeadText || s.leads[0] || p?.leadAction[0] || "";
  const leadIsClause = !userLeadText && !!p?.leadAction.includes(lead);
  // Keep s.bass[0] verbatim mid-sentence so A/B bass-articulation swaps always match cleanly.
  const bass = s.bass[0] ?? "";

  const effectiveLead = d.compactLead ? "" : lead;
  if (pocket && effectiveLead) {
    out.push(sentence(PROSE_GROOVE_FRAMES[gFrame](pocket, effectiveLead, bass, leadIsClause)));
  } else if (pocket) {
    out.push(sentence(PROSE_POCKET_ONLY_FRAMES[gFrame](pocket, bass)));
  } else if (lead) {
    out.push(sentence(bass ? `Led by ${lead}, while ${bass}` : `Led by ${lead}`));
  } else if (bass) {
    out.push(sentence(`Low end locks in as ${bass}`));
  }

  // Verse → chorus / drop contrast sentence (or user arrangement cue).
  const verse = d.includeVerse ? (p?.verseMotion[0] ?? "") : "";
  const lift = d.includeLift ? (p?.userArrangement.length ? listOf(p.userArrangement) : (s.arrangement[0] ?? p?.liftAction[0] ?? "")) : "";
  if (verse && lift) {
    out.push(sentence(PROSE_CONTRAST_FRAMES[frame](verse, lift)));
  } else if (lift) {
    out.push(sentence(capFirst(lift)));
  } else if (verse) {
    out.push(sentence(capFirst(verse)));
  }

  // Vocal or strictly instrumental line.
  const vocal = s.vocal[0];
  if (vocal) {
    out.push(sentence(PROSE_VOCAL_FRAMES[frame](lowerFirst(vocal))));
  } else if (d.compactInst) {
    out.push(sentence(PROSE_INST_SHORT[frame]));
  } else {
    const instLead = userLeadText || (p?.leadAction[0] ? p.leadAction[0].split(/\s+(?:swell|surge|cut|carve|slice|glide|weave|chime|bounce|ripple|pulse|bloom|shimmer|drive|anchor|carry|ride|punctuate|float|layer|echo|ring|sing|play|strum|pick|riff|chug|soar|wash|sweep|stutter|sparkle|stab|flicker|lock|roll|move|flow)\b/i)[0] : s.leads[0]) || "the lead instruments";
    out.push(sentence(PROSE_INST_FRAMES[frame](instLead)));
  }

  // Harmony and textures (brief textures always stay; extra catalog textures only added when needed).
  const harmonyItems = d.includeHarmony ? take(s.harmony, p?.userHarmony.length ? p.userHarmony.length : 1) : [];
  const texCount = d.includeTextures ? Math.max(n.textures.length, 1 + d.extraTextures) : n.textures.length;
  const texItems = texCount > 0 ? nearDistinct(take(s.textures, texCount)) : [];
  const colorParts = [...harmonyItems, ...texItems];
  if (colorParts.length) {
    const colorOpeners = ["Layered with", "Colored by", "Textured with", "Accented with"];
    out.push(sentence(`${colorOpeners[frame]} ${listOf(rotate(colorParts, wording))}`));
  }

  // Mix space & optional era color.
  const cleanMixes = s.mix.filter((x) => !/\bmaster/i.test(x));
  const mixList = d.includeMix ? take(cleanMixes, p?.userMix.length ? Math.min(2, p.userMix.length) : 1) : [];
  const eraList = d.includeEra ? take(s.era, 1) : [];
  const prodItems = [...eraList, ...mixList];
  if (prodItems.length) {
    out.push(sentence(PROSE_MIX_FRAMES[mFrame](listOf(rotate(prodItems, wording)))));
  }

  if (d.includeEnding && s.ending.length) {
    out.push(s.ending[0]);
  }

  const text = out.join(" ").replace(/\s{2,}/g, " ").replace(/\s+([,.])/g, "$1").trim();
  return applyTempoGenres(text, plan.bpm, !!plan.tempoGenre);
}

function renderProse(plan: SonicPlan, wording = 0): string {
  const n = plan.native as NativeParts;
  const p = n.prose;
  const length: PromptLength = plan.length ?? "focused";
  const { min, max } = lengthWindow(length);
  const fill = NATIVE_FILL[length];
  const isWild = length === "wild";

  const hasUserTex = n.textures.length > 0;
  const hasUserHarm = (p?.userHarmony.length ?? 0) > 0;
  const hasUserArr = (p?.userArrangement.length ?? 0) > 0;
  const hasUserMix = (p?.userMix.length ?? 0) > 0;

  const d: ProseDetail = {
    includeVerse: !isWild,
    includeLift: !isWild || hasUserArr,
    includeHarmony: hasUserHarm,
    includeTextures: hasUserTex,
    includeMix: true,
    includeEra: false,
    includeEnding: false,
    compactInst: false,
    compactLead: false,
    extraTextures: 0,
  };

  let text = composeProse(plan, d);

  // 1. Over target ceiling: shed optional non-user clauses cleanly while preserving every user anchor.
  const shrinkOrder: Array<() => boolean> = [
    () => (d.includeEnding ? ((d.includeEnding = false), true) : false),
    () => (d.includeEra ? ((d.includeEra = false), true) : false),
    () => (d.extraTextures > 0 ? ((d.extraTextures -= 1), true) : false),
    () => (d.includeHarmony && !hasUserHarm ? ((d.includeHarmony = false), true) : false),
    () => (d.includeTextures && !hasUserTex ? ((d.includeTextures = false), true) : false),
    () => (d.includeVerse ? ((d.includeVerse = false), true) : false),
    () => (d.includeLift && !hasUserArr ? ((d.includeLift = false), true) : false),
    () => (d.includeMix && !hasUserMix ? ((d.includeMix = false), true) : false),
    () => (!d.compactInst && !n.sections.vocal[0] ? ((d.compactInst = true), true) : false),
    () => (!d.compactLead && !(p?.userLeads.length) ? ((d.compactLead = true), true) : false),
  ];
  for (const step of shrinkOrder) {
    if (text.length <= max) break;
    if (step()) text = composeProse(plan, d);
  }

  // 2. Under fill (or under min): add meaningful musical detail one clause at a time without exceeding max.
  const growOrder: Array<() => ProseDetail | null> = isWild
    ? [
        () => (!d.includeLift ? { ...d, includeLift: true } : null),
        () => (!d.includeMix ? { ...d, includeMix: true } : null),
        () => (!d.includeTextures ? { ...d, includeTextures: true } : null),
        () => (!d.includeHarmony ? { ...d, includeHarmony: true } : null),
        () => (!d.includeVerse ? { ...d, includeVerse: true } : null),
        () => (!d.includeEra ? { ...d, includeEra: true } : null),
        () => (!d.includeEnding ? { ...d, includeEnding: true } : null),
        () => (d.extraTextures < 2 ? { ...d, includeTextures: true, extraTextures: d.extraTextures + 1 } : null),
      ]
    : [
        () => (!d.includeVerse ? { ...d, includeVerse: true } : null),
        () => (!d.includeLift ? { ...d, includeLift: true } : null),
        () => (!d.includeMix ? { ...d, includeMix: true } : null),
        () => (!d.includeTextures ? { ...d, includeTextures: true } : null),
        () => (!d.includeHarmony ? { ...d, includeHarmony: true } : null),
        () => (!d.includeEra ? { ...d, includeEra: true } : null),
        () => (!d.includeEnding ? { ...d, includeEnding: true } : null),
        () => (d.extraTextures < 2 ? { ...d, includeTextures: true, extraTextures: d.extraTextures + 1 } : null),
        () => (d.extraTextures < 3 ? { ...d, includeTextures: true, extraTextures: d.extraTextures + 1 } : null),
      ];

  for (const nextTrial of growOrder) {
    if (text.length >= fill && text.length >= min) break;
    const trial = nextTrial();
    if (!trial) continue;
    const candidate = composeProse(plan, trial);
    if (candidate.length <= max && candidate.length > text.length) {
      Object.assign(d, trial);
      text = candidate;
    }
  }

  return wording > 0 ? composeProse(plan, d, wording) : text;
}

/* ------------------------------------------------------------------------------------------ */
/* Expanded / Legacy Structured Renderer (Expanded 600–900, Tight 600–850, Detailed 800–975)  */
/* ------------------------------------------------------------------------------------------ */

function compose(plan: SonicPlan, d: Detail, wording = 0): string {
  const n = plan.native as NativeParts;
  const s = n.sections;
  const out: string[] = [];
  const vary = (list: string[]) => rotate(list, wording);
  const frame = wording % LEAD_FRAMES.length;

  out.push(openingSentence(plan, n));

  const leads = listOf(vary(take(s.leads, d.leads)));
  const vocal = s.vocal[0];
  out.push(sentence(LEAD_FRAMES[frame](leads, vocal ? lowerFirst(vocal) : "")));

  if (d.drums && s.drums.length) out.push(sentence(`${DRUM_HEADINGS[frame]}: ${listOf(vary(take(s.drums, d.drums)))}`));
  // Bass music: the first bass phrase answers the hook, so hook and bass read as call and response.
  const drops = n.edm && hasDrops(familyKeys([plan.primaryGenre, plan.secondaryGenre, plan.accentGenre]));
  const bassList = vary(take(s.bass, d.bass));
  // Never with a word the brief excludes ("riddim, no hook").
  const answering = `${bassList[0]} answering the hook in the gaps`;
  if (drops && bassList[0] && leads && !RELATIONAL.test(bassList[0]) && !phraseExcluded(answering, plan.exclusions)) bassList[0] = answering;
  const low = [...bassList, ...vary(take(s.harmony, d.harmony))];
  if (low.length) out.push(sentence(`${n.headings?.bass ?? "Bass and harmony"}: ${listOf(low)}`));

  // Near-duplicates are settled before the order varies, so a Rephrase keeps the same textures.
  const tex = vary(nearDistinct([...take(s.textures, d.textures), ...take(s.extras, d.extras)]));
  if (tex.length) out.push(sentence(`${n.headings?.textures ?? "Textures"}: ${listOf(tex)}`));

  // Two or three production priorities and no mastering buzzwords: a few consequential choices read better than a stack.
  const mixes = take(s.mix.filter((x) => !/\bmaster/i.test(x)), Math.min(d.mix, 2));
  const prod = [...take(s.era, d.era), ...vary(mixes)];
  if (prod.length) out.push(sentence(`${PRODUCTION_HEADINGS[frame]}: ${listOf(prod)}`));

  if (d.arrangement && s.arrangement.length) {
    const arc = listOf(take(s.arrangement, 1));
    // The final-drop change is a musical choice, so it depends on the plan alone, never on the wording.
    const deltas = allowedDeltas((x) => phraseExcluded(x, plan.exclusions));
    const delta = deltas.length ? deltas[(plan.seed >>> 0) % deltas.length] : "";
    out.push(sentence(`Arrangement: ${drops && delta ? withDropDelta(arc.split(/,\s*/), delta).join(", ") : arc}`));
  }
  if (d.ending && s.ending.length) out.push(take(s.ending, 1)[0]);

  const text = out.join(" ").replace(/\s{2,}/g, " ").replace(/\s+([,.])/g, "$1").trim();
  return applyTempoGenres(text, plan.bpm, !!plan.tempoGenre);
}

export function renderNative(plan: SonicPlan, wording = 0): string {
  if (isProseLength(plan.length)) {
    return renderProse(plan, wording);
  }
  const n = plan.native as NativeParts;
  const length: PromptLength = plan.length ?? "expanded";
  const fill = NATIVE_FILL[length];
  const { max } = lengthWindow(length);
  const maxPerSlot = length === "expanded" ? 2 : 4;
  const d: Detail = {
    leads: 1,
    drums: 1,
    bass: 1,
    harmony: length === "tight" ? 0 : 1,
    // The brief's own textures always stay.
    textures: Math.max(1, n.textures.length),
    extras: 0,
    era: 0,
    mix: 1,
    arrangement: 0,
    ending: 0,
  };
  let text = compose(plan, d);
  // Sparse banks (jazz) need more than one pass; later passes also deepen drums and bass.
  for (const key of [...GROW, ...GROW, "drums", "bass", "drums", "bass", "harmony", "leads"] as (keyof Detail)[]) {
    if (text.length >= fill) break;
    const cap = key === "arrangement" || key === "ending" || key === "era" ? 1 : maxPerSlot;
    const trial = { ...d, [key]: Math.min(d[key] + 1, cap) };
    if (trial[key] === d[key]) continue;
    const next = compose(plan, trial);
    if (next.length <= max) {
      Object.assign(d, trial);
      text = next;
    }
  }
  // Rephrase: the detail chosen for the original wording, so the same phrases; only frames and order change.
  return wording > 0 ? compose(plan, d, wording) : text;
}
