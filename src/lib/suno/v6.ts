import { PromptCandidate, PromptLength, SunoModelTarget } from "./types.ts";

export const V6_CHECKED = "2026-12-23";

export interface V6CreateSettings {
  model: SunoModelTarget;
  maxMode: boolean;
  variety: string;
  personalize: boolean;
}

export const DEFAULT_V6_CREATE: V6CreateSettings = {
  model: "v6.1",
  maxMode: false,
  variety: "off",
  personalize: false,
};

export interface V6ModelOption {
  id: SunoModelTarget;
  label: string;
  shortLabel: string;
  plan: string;
  picker: string;
  use: string;
  defaultLength: PromptLength;
  includeVocalStability: boolean;
  maxSlotsPerCategory: number;
}

export const V6_MODELS: V6ModelOption[] = [
  {
    id: "v6.1",
    label: "v6.1 Pro (Pro / Premier)",
    shortLabel: "v6.1 Pro",
    plan: "Pro and Premier",
    picker: "Flagship v6.1 — sharper audio fidelity, clearer vocal control, and stronger section adherence.",
    use: "Precision flagship. Best with Focused (400–600 chars) verb-driven prompts specifying verse-to-chorus contrast, instrument jobs, and steady vocal tone.",
    defaultLength: "focused",
    includeVocalStability: true,
    maxSlotsPerCategory: 2,
  },
  {
    id: "v6.1-wild",
    label: "v6.1 Wild (Pro / Premier)",
    shortLabel: "v6.1 Wild",
    plan: "Pro and Premier",
    picker: "Experimental v6.1 — wider melodic range and less predictable musical choices.",
    use: "Exploration. Best with leaner Wild (280–460 chars) prompts that lock core genre, groove, and 2–3 signature sounds while leaving melodic breathing room.",
    defaultLength: "wild",
    includeVocalStability: false,
    maxSlotsPerCategory: 1,
  },
  {
    id: "v6-mini",
    label: "v6-mini (All Plans)",
    shortLabel: "v6-mini",
    plan: "All plans (free)",
    picker: "A free, more efficient version of the v6 family.",
    use: "Fast drafts and high-volume idea capture. Uses Focused (400–600 chars) prompts with clear, direct instrument and groove cues.",
    defaultLength: "focused",
    includeVocalStability: false,
    maxSlotsPerCategory: 2,
  },
];

export function isSunoModelTarget(value: unknown): value is SunoModelTarget {
  return value === "v6.1" || value === "v6.1-wild" || value === "v6-mini";
}

export function normalizeModelTarget(value: unknown): SunoModelTarget {
  if (value === "v6.1-wild" || value === "v6-wild") return "v6.1-wild";
  if (value === "v6-mini") return "v6-mini";
  return "v6.1";
}

export function modelProfile(target: SunoModelTarget | undefined): V6ModelOption {
  const normalized = normalizeModelTarget(target);
  return V6_MODELS.find((m) => m.id === normalized) ?? V6_MODELS[0];
}

export interface VarietyStop {
  id: string;
  label: string;
  hint: string;
}

export const VARIETY_STOPS: VarietyStop[] = [
  {
    id: "off",
    label: "Off",
    hint: "Exact style — Suno does not rewrite your Styles text. Recommended for compiled prompts.",
  },
  {
    id: "normal",
    label: "Normal",
    hint: "Balanced variety. Rewrites parts of the Styles prompt between takes.",
  },
  {
    id: "high",
    label: "High",
    hint: "Distinct styles. Larger rewrite of the Styles box per take.",
  },
  {
    id: "extra",
    label: "Extra",
    hint: "Bold exploration. Style tags drift further from what you typed.",
  },
  {
    id: "max",
    label: "Max",
    hint: "Unreasonably varied. Maximum style-prompt rewrite.",
  },
];

const ALPHANUM = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export function randomPromptId(length: number = 8): string {
  const out: string[] = [];
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    const bytes = new Uint8Array(length);
    crypto.getRandomValues(bytes);
    for (const b of bytes) out.push(ALPHANUM[b % ALPHANUM.length]);
    return out.join("");
  }
  for (let i = 0; i < length; i++) {
    out.push(ALPHANUM[Math.floor(Math.random() * ALPHANUM.length)]);
  }
  return out.join("");
}

export function formatAllPromptsTxt(prompts: PromptCandidate[]): string {
  return prompts
    .map((p) => {
      return `${p.title}\n${p.styles}\n====\n`;
    })
    .join("\n");
}

export function v6Advice(settings: V6CreateSettings): string {
  const model = modelProfile(settings.model);
  const variety = VARIETY_STOPS.find((v) => v.id === settings.variety);
  const bits = [
    `Model: ${model.label}. ${model.use}`,
    `Max Mode: ${
      settings.maxMode ? "On" : "Off"
    }. Official: costs more credits; best for songs longer than two minutes, covers that should stay close to the source, style transfer, and keeping vocals/style consistent through the track. Standard (Off) is enough for short drafts.`,
    `Variety: ${
      variety?.label ?? settings.variety
    }. Official: introduces variety by adjusting and updating your style prompts. Reduce to Off (0) to retain full control of your Styles text.`,
    `Personalize (My Taste): ${
      settings.personalize ? "On" : "Off"
    }. When On, v6.1 can steer toward your Taste profile and, with Variety above Off, use it to branch style directions. Leave Off when compiled Styles should dominate.`,
  ];
  return bits.join("\n");
}

export const V6_SNAPSHOT = `Suno v6.1 family launched 2026-12-14 (following v6 on 2026-09-09). Checked ${V6_CHECKED}.

Models
- v6.1 (Pro / Premier) — Flagship precision model. Stronger vocal clarity, cleaner separation, and tighter adherence to section contrast and active instrument roles. Best paired with Focused (400–600 char) verb-driven Styles prompts.
- v6.1-wild (Pro / Premier) — Experimental v6.1 sibling tuned for wider melodic range and fewer safe choices. Best paired with leaner Wild (280–460 char) prompts that anchor genre, pocket, and 2–3 core sounds while leaving room to explore.
- v6-mini (All Plans) — Free, faster model in the v6 family for rapid drafting and high-volume ideation.
All three support up to 8 minutes per generation.

Advanced Create / More Options
- Max Mode: Off / On. Spends more compute (more credits) for longer-form consistency (>2 minutes, covers, vocal stability).
- Variety: Off, Normal, High, Extra, Max. Rewrites the Styles prompt to introduce variation. Set to Off (0) to keep compiled Styles verbatim.
- Personalize (My Taste): Off / On. Steers toward your Taste profile. Leave Off for controlled A/B testing.
- Exclude: Put unwanted instruments or textures in Exclude instead of writing negative phrases in Styles.

For this compiler: choose v6.1 Pro (Focused 400–600) for controlled production precision, or v6.1 Wild (Wild 280–460) for adventurous melodic discovery, both with Variety Off.`;
