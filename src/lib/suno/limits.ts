import type { PromptLength } from "./types.ts";

/** Hard field cap in Suno's Styles box. */
export const HARD_MAX_CHARS = 1000;

/** Wild Styles target window: lean, high-signal prompts for v6.1-wild melodic breathing room. */
export const WILD_MIN_CHARS = 280;
export const WILD_MAX_CHARS = 460;

/** Focused Styles target window: default v6.1 Pro / v6-mini decision-dense sweet spot. */
export const FOCUSED_MIN_CHARS = 400;
export const FOCUSED_MAX_CHARS = 600;

/** Expanded Styles target window: fuller multi-layer production detail without bloated padding. */
export const EXPANDED_MIN_CHARS = 600;
export const EXPANDED_MAX_CHARS = 900;

/** Legacy Detailed / Tight target windows kept for saved sessions and direct API callers. */
export const MIN_CHARS = 800;
export const MAX_CHARS = 975;
export const TIGHT_MIN_CHARS = 600;
export const TIGHT_MAX_CHARS = 850;

export const DEFAULT_PROMPT_LENGTH: PromptLength = "focused";

export interface LengthWindow {
  /** Hard gate: below this the prompt fails. */
  min: number;
  /** Target ceiling the renderers aim for. */
  max: number;
  /** Hard gate: above this the prompt fails. */
  hardMax: number;
  /** The most of the prompt's characters the vocal description may take. */
  vocalShare: number;
}

export const LENGTH_WINDOWS: Record<PromptLength, LengthWindow> = {
  wild: { min: WILD_MIN_CHARS, max: WILD_MAX_CHARS, hardMax: 520, vocalShare: 0.28 },
  focused: { min: FOCUSED_MIN_CHARS, max: FOCUSED_MAX_CHARS, hardMax: 650, vocalShare: 0.25 },
  expanded: { min: EXPANDED_MIN_CHARS, max: EXPANDED_MAX_CHARS, hardMax: HARD_MAX_CHARS, vocalShare: 0.25 },
  tight: { min: TIGHT_MIN_CHARS, max: TIGHT_MAX_CHARS, hardMax: TIGHT_MAX_CHARS, vocalShare: 0.15 },
  detailed: { min: MIN_CHARS, max: MAX_CHARS, hardMax: HARD_MAX_CHARS, vocalShare: 0.25 },
};

export function isValidPromptLength(value: unknown): value is PromptLength {
  return value === "wild" || value === "focused" || value === "expanded" || value === "tight" || value === "detailed";
}

export function lengthWindow(length: PromptLength | undefined): LengthWindow {
  if (length && isValidPromptLength(length)) return LENGTH_WINDOWS[length];
  return LENGTH_WINDOWS[DEFAULT_PROMPT_LENGTH];
}

export function isProseLength(length: PromptLength | undefined): boolean {
  const effective = length && isValidPromptLength(length) ? length : DEFAULT_PROMPT_LENGTH;
  return effective === "wild" || effective === "focused";
}

export function lengthLabel(length: PromptLength | undefined): string {
  switch (length) {
    case "wild":
      return "Wild";
    case "expanded":
      return "Expanded";
    case "tight":
      return "Tight";
    case "detailed":
      return "Detailed";
    case "focused":
    default:
      return "Focused";
  }
}

/**
 * Characters the vocal description may use. The share is taken of the window's minimum, so a vocal
 * that fits its budget stays inside the cap however long the finished prompt turns out.
 */
export function vocalBudget(length: PromptLength | undefined): number {
  const w = lengthWindow(length);
  return Math.floor(w.min * w.vocalShare);
}
