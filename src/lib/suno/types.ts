import type { ArrangementCue, TempoMention } from "./intent.ts";
import type { VariationMode } from "./native/identity.ts";

export interface ParsedInput {
  raw: string;
  count: number;
  genres: string[];
  /** Genres the blend resolver merged or dropped, and tempo conflicts, as readable notes. */
  genreNotes?: string[];
  bpm?: number;
  /** Prompt length the user chose; defaults to model target ("focused" for v6.1, "wild" for v6.1-wild). */
  length?: PromptLength;
  /** Target Suno model shaping prompt length, section density, and vocal cues. */
  modelTarget?: SunoModelTarget;
  key?: string;
  meter?: string;
  tempoMentions?: TempoMention[];
  exclusions?: string[];
  arrangementCues?: ArrangementCue[];
  variationMode?: VariationMode;
  moods: string[];
  atmospheres: string[];
  instruments: string[];
  explicitInstruments?: string[];
  vocals?: VocalPreferences;
  grooveHints: string[];
  bassHints: string[];
  drumHints: string[];
  harmonyHints: string[];
  arrangementHints: string[];
  mixHints: string[];
  soundDesignHints: string[];
  drafts: string[];
  references: string[];
  mandatory: string[];
  instrumental: boolean;
  /** True when the Instrumental toggle (not the brief's own words) made this brief instrumental. */
  instrumentalByToggle?: boolean;
  /** Scene words from the brief ("sunset rooftop"), carried into the prompt as written. */
  scenes?: string[];
  /** Textures the brief named ("vinyl crackle"). */
  textures?: string[];
  /** Instruments with their modifiers ("acoustic guitar"), never rewritten. */
  instrumentPhrases?: string[];
  /** Genre-like words found in neither the ontology nor the native catalog; passed through verbatim. */
  unknownGenres?: string[];
  /** Set when a native (non-bass) family handles the brief. */
  native?: NativeRoute;
  profileEnabled: boolean;
  blendBand?: "tame" | "weird" | "unhinged";
  mode: "minimal" | "standard" | "advanced" | "reference" | "rewrite" | "variants";
}

export interface NativeRoute {
  /** Catalog ids of the primary and (optional) secondary sub-genre; "general" for unknown genres. */
  primary: string;
  secondary?: string;
  /** A third distinct sub-genre; it adds a little flavour and a name in the opening clause. */
  tertiary?: string;
  /** The user's own genre words when the library has no entry for them. */
  verbatim?: string;
  /** The user's own spelling of the matched sub-genres ("lo-fi jazz hop"), used for the opening clause. */
  labels?: { primary?: string; secondary?: string; tertiary?: string };
}

/** Verb-driven clauses chosen from the selected sonic lineage for v6.1 / v6.1-Wild prose rendering. */
export interface NativeProseParts {
  pocket: string[];
  verseMotion: string[];
  liftAction: string[];
  leadAction: string[];
  bassAction: string[];
  vocalDelivery: string[];
  mixSpace: string[];
  /** Explicit user-supplied instrument phrases or named instruments that must stay prominent. */
  userLeads: string[];
  /** Explicit user-supplied hints that must survive tightening. */
  userDrums: string[];
  userBass: string[];
  userHarmony: string[];
  userArrangement: string[];
  userMix: string[];
}

/** The native pipeline's section banks, already rotated for this variant. */
export interface NativeParts {
  genreLabel: string;
  sections: Record<string, string[]>;
  scenes: string[];
  textures: string[];
  /** The primary or secondary sub-genre belongs to the bass/rap world. */
  edm?: boolean;
  /** Words the genre makes legitimate for the bleed gate. */
  allow?: string;
  headings?: { bass?: string; textures?: string };
  /** Selected sonic lineage (archetype) id and human label for v6.1 diversity. */
  archetypeId?: string;
  archetypeLabel?: string;
  /** Filtered verb-driven clauses for Focused / Wild prose rendering. */
  prose?: NativeProseParts;
}

export interface VocalPreferences {
  present?: boolean;
  presentation?: "female" | "male" | "lead";
  register?: string;
  timbre?: string;
  delivery?: string;
  style?:
    | "sung"
    | "rap"
    | "talk-rap"
    | "melodic-rap"
    | "sung-rap"
    | "sing-rap"
    | "mumble-rap"
    | "soundcloud-rap"
    | "autotuned-rap"
    | "lyrical-rap"
    | "chops"
    | "hybrid";
  language?: string;
  processing?: string[];
  rawDescription?: string;
  descriptors?: string[];
  textureVariations?: string[];
  /** An optional extra trait for the generated vocal phrase, used only when the vocal sentence has room. */
  deliveryDetail?: string;
  /** The tone, gender and register the brief named, in that order ("breathy female alto"). */
  briefVoice?: string;
  /** True when the brief itself named the vocal processing (autotune, slapback); false when it was planned. */
  processingFromBrief?: boolean;
  /**
   * How much of the Styles text the vocal may take. "compact" when the brief only names the basics
   * ("male rap", "female vocals"), so the characters go to the production; "detailed" when the
   * brief describes the voice at length.
   */
  detail?: "compact" | "detailed";
}

export interface SonicPlan {
  bpm: number;
  key?: string;
  meter?: string;
  exclusions?: string[];
  arrangementCues?: ArrangementCue[];
  variationMode?: VariationMode;
  sonicIdentity?: string;
  abAxis?: "bass";
  primaryGenre: string;
  secondaryGenre?: string;
  accentGenre?: string;
  donors: {
    rhythm?: string;
    bass?: string;
    harmony?: string;
    melody?: string;
    atmosphere?: string;
    vocals?: string;
  };
  moodPrimary: string;
  moodSecondary?: string;
  /** The reconciled mood as one phrase ("dark and aggressive with an emotional edge"), when the brief named moods. */
  moodPhrase?: string;
  /** Tempo conflicts between the requested BPM and the blended genres. */
  bpmNotes?: string[];
  atmosphere: string[];
  metricFeel: string;
  groove: string[];
  drums: string[];
  bass: string[];
  bassBehavior: string[];
  harmony: string[];
  melody: string[];
  instruments: string[];
  vocals: VocalPreferences;
  arrangement: string[];
  soundDesign: string[];
  mix: string[];
  master: string[];
  titlePhrase: string;
  anchors: string[];
  recipeId: string;
  /** Present when the plan came from the native (non-bass) pipeline. */
  native?: NativeParts;
  /** The brief as typed, so the validator can tell which words the user asked for. */
  briefText?: string;
  /** Genre words the library does not know, carried verbatim into the opening clause. */
  unknownGenres?: string[];
  scenes?: string[];
  textures?: string[];
  variantAxes: string[];
  seed: number;
  /**
   * True when a tempo-named genre ("140 UKG Dubstep", "140 Bass") carries the tempo, so the prompt
   * writes the number inside the genre name and names no separate BPM (see tempo-genre.ts).
   */
  tempoGenre?: boolean;
  /** Prompt length the user chose: Wild (280–460), Focused (400–600), Expanded (600–900), plus legacy Tight/Detailed. */
  length?: PromptLength;
  /** Target Suno model shaping density, prose style, and vocal-stability cues. */
  modelTarget?: SunoModelTarget;
  /** Selected sonic lineage (archetype) id and readable label. */
  archetypeId?: string;
  archetypeLabel?: string;
}

/** Target Suno model family. */
export type SunoModelTarget = "v6.1" | "v6.1-wild" | "v6-mini";

/**
 * Prompt length targets:
 * - wild:     280–460 chars (v6.1-wild melodic breathing room)
 * - focused:  400–600 chars (default for v6.1 Pro / v6-mini)
 * - expanded: 600–900 chars (fuller multi-layer production detail)
 * Legacy "tight" (600–850) and "detailed" (800–975) remain accepted for saved sessions and callers.
 */
export type PromptLength = "wild" | "focused" | "expanded" | "tight" | "detailed";

export interface HardGates {
  characterRange: boolean;
  integerBpm: boolean;
  protectedReferences: boolean;
  positivePrompting: boolean;
  stylesOnly: boolean;
  uniqueness: boolean;
  /** No conflicting BPMs, vocal terms in instrumentals, mood clashes or bass-music phrasing in other genres. */
  noContradictions?: boolean;
  /** Non-EDM wording (acoustic guitar, vinyl crackle...) in a bass/rap prompt that the brief did not ask for. */
  noGenreBleed?: boolean;
  noExcludedConcepts?: boolean;
}

export interface PromptCandidate {
  title: string;
  exclude?: string;
  fixStrategy?: "preserved" | "compressed" | "expanded" | "recompiled";
  seed: number;
  key?: string;
  phrase: string;
  bpm: number;
  characters: number;
  styles: string;
  plan: SonicPlan;
  score: number;
  hardGates: HardGates;
  issues: string[];
}

export interface GenerateResult {
  prompts: PromptCandidate[];
  parsed: ParsedInput;
}

export interface HistoryPromptItem {
  title: string;
  seed?: number;
  key?: string;
  styles: string;
  characters: number;
  bpm: number;
  score: number;
  primaryGenre?: string;
  secondaryGenre?: string;
  accentGenre?: string;
  archetypeLabel?: string;
  recipeId?: string;
}

export interface HistoryEntry {
  id: string;
  createdAt: string;
  brief: string;
  seed: number;
  profileEnabled: boolean;
  /** The Instrumental toggle when this entry was generated (v5.6.0+). */
  instrumentalDefault?: boolean;
  /** The Length setting when this entry was generated (v5.8.0+). */
  promptLength?: PromptLength;
  /** The Suno Model Target when this entry was generated (v6.1 overhaul). */
  modelTarget?: SunoModelTarget;
  prompts: HistoryPromptItem[];
}
