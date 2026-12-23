import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { generateStylesPrompts } from "../src/lib/suno/generate.ts";
import { GENERAL_SUB, NATIVE_SUBS } from "../src/lib/suno/native/catalog.ts";
import { archetypesFor } from "../src/lib/suno/native/archetypes.ts";
import { bassMusicLeaks, nonEdmBleed, vocalTermsIn } from "../src/lib/suno/consistency.ts";
import { allHardGatesPass, ARTIST_LEAK_RE, NEGATIVE_RE } from "../src/lib/suno/validate.ts";
import { LENGTH_WINDOWS } from "../src/lib/suno/limits.ts";
import { rephrase } from "../src/lib/suno/rephrase.ts";
import { vocalPortion } from "../src/lib/suno/render.ts";
import { checkAiRewrite, rewordInstruction } from "../src/lib/ai/check.ts";
import { assistantRequest, checkAssistantAnswer } from "../src/lib/ai/handoff.ts";
import { recheckWordings, readWordings } from "../src/hooks/useStylesWorkbench.ts";
import { parseHistory } from "../src/lib/browser/storage.ts";
import type { PromptLength } from "../src/lib/suno/types.ts";

function jaccard(a: string, b: string): number {
  const tok = (s: string) =>
    new Set(
      s
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .split(/\s+/)
        .filter((w) => w.length > 3),
    );
  const sa = tok(a);
  const sb = tok(b);
  let inter = 0;
  for (const w of sa) if (sb.has(w)) inter++;
  return inter / Math.max(1, sa.size + sb.size - inter);
}

describe("v6.1 & v6.1-Wild full-catalog sonic lineages", () => {
  it("covers all 61 sub-genres (60 native + general) with zero bleed, bass-leak, vocal-in-nonvocal, negative, or artist issues", () => {
    const subs = [...NATIVE_SUBS, GENERAL_SUB];
    assert.equal(subs.length, 61);
    const failures: string[] = [];
    for (const sub of subs) {
      const group = archetypesFor(sub.id);
      if (!group || group.length < 3) {
        failures.push(`${sub.id}: missing or <3 archetypes`);
        continue;
      }
      const allowed = [sub.name, sub.allow ?? ""].join(" ");
      const dancehall = sub.id === "reggae-dancehall";
      for (const a of group) {
        const fields = ["pocket", "verseMotion", "liftAction", "leadAction", "bassAction", "vocalDelivery", "mixSpace"] as const;
        for (const k of fields) {
          assert.ok(a[k].length >= 2, `${sub.id}/${a.id}.${k} should have >=2 variants`);
          for (const phrase of a[k]) {
            if (sub.edm && nonEdmBleed(phrase, allowed).length) {
              failures.push(`nonEdmBleed ${sub.id}/${a.id}.${k}: ${phrase}`);
            }
            if (!sub.edm && bassMusicLeaks(phrase, allowed, dancehall).length) {
              failures.push(`bassMusicLeaks ${sub.id}/${a.id}.${k}: ${phrase}`);
            }
            if (k !== "vocalDelivery" && vocalTermsIn(phrase).length) {
              failures.push(`vocalInNonVocal ${sub.id}/${a.id}.${k}: ${phrase}`);
            }
            if (NEGATIVE_RE.test(phrase)) failures.push(`negative ${sub.id}/${a.id}.${k}: ${phrase}`);
            if (ARTIST_LEAK_RE.test(phrase)) failures.push(`artist ${sub.id}/${a.id}.${k}: ${phrase}`);
          }
        }
      }
    }
    assert.deepEqual(failures, []);
  });

  it("Future Bass: 6 variations produce 6 distinct sonic lineages with low lexical overlap (< 0.65)", () => {
    const res = generateStylesPrompts("Future Bass", { count: 6, modelTarget: "v6.1", seed: 42 });
    assert.equal(res.prompts.length, 6);
    const ids = new Set(res.prompts.map((p) => p.plan.archetypeId));
    assert.equal(ids.size, 6, `expected 6 distinct lineages, got ${[...ids].join(", ")}`);
    for (const p of res.prompts) {
      assert.ok(allHardGatesPass(p.hardGates), `${p.plan.archetypeLabel}: ${p.issues.join("; ")}`);
      assert.ok(p.characters >= 400 && p.characters <= 600, `${p.plan.archetypeLabel}: ${p.characters}`);
      assert.doesNotMatch(p.styles, /\bDrums:|\bTextures:|\bProduction:/, "Focused prose avoids rigid listicle headings");
    }
    for (let i = 0; i < res.prompts.length; i++) {
      for (let j = i + 1; j < res.prompts.length; j++) {
        const sim = jaccard(res.prompts[i].styles, res.prompts[j].styles);
        assert.ok(sim < 0.65, `pair (${i},${j}) similarity ${sim.toFixed(2)} >= 0.65`);
      }
    }
  });

  it("routes brief keywords to matching Future Bass sonic lineages first", () => {
    const dark = generateStylesPrompts("dark cinematic future bass", { count: 1, seed: 7 }).prompts[0];
    assert.equal(dark.plan.archetypeId, "fb-dark-cinematic");

    const glitch = generateStylesPrompts("off-kilter experimental future bass", { count: 1, seed: 7 }).prompts[0];
    assert.equal(glitch.plan.archetypeId, "fb-offkilter-glitch");

    const warm = generateStylesPrompts("warm nostalgic cozy future bass", { count: 1, seed: 7 }).prompts[0];
    assert.equal(warm.plan.archetypeId, "fb-warm-keys");
  });
});

describe("Model target & length window contracts (v6.1 Pro, v6.1 Wild, v6-mini)", () => {
  it("defaults to Focused (400–600) for v6.1 Pro / v6-mini and Wild (280–460) for v6.1 Wild", () => {
    const pro = generateStylesPrompts("Future Bass, female vocals", { count: 2, modelTarget: "v6.1", seed: 11 }).prompts;
    const wild = generateStylesPrompts("Future Bass, female vocals", { count: 2, modelTarget: "v6.1-wild", seed: 11 }).prompts;
    const mini = generateStylesPrompts("Future Bass, female vocals", { count: 2, modelTarget: "v6-mini", seed: 11 }).prompts;

    for (const p of pro) {
      assert.equal(p.plan.modelTarget, "v6.1");
      assert.equal(p.plan.length, "focused");
      assert.ok(p.characters >= 400 && p.characters <= 600, `v6.1: ${p.characters}`);
      assert.ok(allHardGatesPass(p.hardGates), p.issues.join("; "));
    }
    for (const p of wild) {
      assert.equal(p.plan.modelTarget, "v6.1-wild");
      assert.equal(p.plan.length, "wild");
      assert.ok(p.characters >= 280 && p.characters <= 460, `v6.1-wild: ${p.characters}`);
      assert.ok(allHardGatesPass(p.hardGates), p.issues.join("; "));
    }
    for (const p of mini) {
      assert.equal(p.plan.modelTarget, "v6-mini");
      assert.equal(p.plan.length, "focused");
      assert.ok(p.characters >= 400 && p.characters <= 600, `v6-mini: ${p.characters}`);
      assert.ok(allHardGatesPass(p.hardGates), p.issues.join("; "));
    }
    assert.ok(wild[0].characters < pro[0].characters, `wild (${wild[0].characters}) should be leaner than pro (${pro[0].characters})`);
  });

  it("adds vocal stability cue on v6.1 Pro sung leads when within vocal budget, and omits it on v6.1 Wild", () => {
    const pro = generateStylesPrompts("indie pop, 118 BPM, female vocals", { count: 1, modelTarget: "v6.1", seed: 9 }).prompts[0];
    const wild = generateStylesPrompts("indie pop, 118 BPM, female vocals", { count: 1, modelTarget: "v6.1-wild", seed: 9 }).prompts[0];
    assert.match(pro.styles, /consistent vocal timbre|steady vocal tone|anchored vocal tone/i, pro.styles);
    assert.doesNotMatch(wild.styles, /consistent vocal timbre|steady vocal tone|anchored vocal tone/i, wild.styles);
  });

  it("all 5 length windows (wild, focused, expanded, tight, detailed) pass gates, vocal caps, and 3 consecutive rephrases", () => {
    const briefs = [
      "Future Bass, 145 BPM, female vocals",
      "140 UKG Dubstep, dark, instrumental",
      "indie folk ballad, warm acoustic guitar, breathy female alto vocals",
      "dark melodic techno, 128 BPM, rainy warehouse",
    ];
    const lengths: PromptLength[] = ["wild", "focused", "expanded", "tight", "detailed"];
    for (const length of lengths) {
      const win = LENGTH_WINDOWS[length];
      for (const brief of briefs) {
        const p = generateStylesPrompts(brief, { count: 1, seed: 7, length }).prompts[0];
        assert.ok(p.characters >= win.min && p.characters <= win.max, `${length} ${brief}: ${p.characters}`);
        assert.ok(allHardGatesPass(p.hardGates), `${length} ${brief}: ${p.issues.join("; ")}`);
        if (p.plan.vocals.present !== false) {
          const share = vocalPortion(p.styles, p.plan) / p.characters;
          assert.ok(share <= win.vocalShare, `${length} ${brief}: vocal share ${(share * 100).toFixed(1)}%`);
        }
        const seen: string[] = [];
        let after = 0;
        for (let i = 0; i < 3; i++) {
          const r = rephrase(p, after, seen);
          assert.ok(r, `${length} ${brief}: rephrase ${i + 1} returned null`);
          seen.push(r.text);
          after = r.wording;
        }
      }
    }
  });
});

describe("AI Assist: v6.1 Producer Polish vs Strict Reword", () => {
  const candidate = generateStylesPrompts("Future Bass, 145 BPM, neon skyline, exclude saxophone, female vocals", {
    count: 1,
    modelTarget: "v6.1",
    seed: 19,
  }).prompts[0];

  it("assistantRequest in polish mode includes v6.1 guidance, original brief, Exclude list, and sonic lineage", () => {
    const req = assistantRequest(candidate, candidate.styles, "polish");
    assert.match(req, /v6\.1 Pro/);
    assert.match(req, /400 and 600 characters/);
    assert.match(req, /Original brief:.*neon skyline/i);
    assert.match(req, /Exclude.*saxophone/i);
    assert.match(req, /Sonic lineage:/);
    assert.match(rewordInstruction(candidate, "polish"), /active musical verbs/i);
  });

  it("polish mode accepts natural producer prose while still rejecting artist leaks, excluded concepts, added genres, and wrong BPM", () => {
    const polished =
      "Future bass at 145 BPM with an emotional euphoric pull, evoking a neon skyline atmosphere. " +
      "Crisp half-time drums and shimmering synth arpeggios drive intimate verses before soaring supersaw chords bloom into a wide sidechained chorus drop, anchored by tight centered sub bass. " +
      "Female lead vocal holds steady tone across sections. " +
      "Mix balances wide sparkling top end with clean mono sub weight and punchy snare transients.";
    assert.ok(polished.length >= 400 && polished.length <= 600, String(polished.length));
    const ok = checkAssistantAnswer(polished, candidate, candidate, "polish");
    assert.equal(ok.ok, true, ok.problems.join("; "));

    // Strict mode rejects the free-form prose rewrite because it changed vocabulary/added sounds.
    const strict = checkAiRewrite(polished, candidate, "strict");
    assert.equal(strict.ok, false);

    // Polish mode still enforces all safety gates.
    assert.equal(checkAiRewrite(polished.replace("145 BPM", "128 BPM"), candidate, "polish").ok, false);
    assert.equal(checkAiRewrite(polished.replace("snare transients.", "saxophone solo."), candidate, "polish").ok, false);
    assert.equal(checkAiRewrite(polished.replace("snare transients.", "in the style of Flume."), candidate, "polish").ok, false);
    assert.equal(checkAiRewrite(polished.replace("snare transients.", "with techno influence."), candidate, "polish").ok, false);

    // Restoring a polish-mode assistant wording preserves its mode and passes recheckWordings.
    const restored = readWordings({ 0: { text: ok.text, source: "assistant", mode: "polish" } });
    assert.equal(restored[0]?.mode, "polish");
    const checked = recheckWordings(restored, [candidate]);
    assert.deepEqual(Object.keys(checked), ["0"]);
  });

  it("storage parseHistory preserves new length modes, modelTarget, and archetypeLabel", () => {
    const entries = parseHistory([
      {
        id: "1",
        createdAt: "2026-12-23T10:00:00.000Z",
        brief: "Future Bass",
        seed: 42,
        profileEnabled: true,
        promptLength: "wild",
        modelTarget: "v6.1-wild",
        prompts: [
          {
            title: "Seed #",
            styles: "Future bass at 145 BPM.",
            characters: 24,
            bpm: 145,
            score: 90,
            archetypeLabel: "Off-Kilter Glitch",
          },
        ],
      },
    ]);
    assert.equal(entries.length, 1);
    assert.equal(entries[0].promptLength, "wild");
    assert.equal(entries[0].modelTarget, "v6.1-wild");
    assert.equal(entries[0].prompts[0].archetypeLabel, "Off-Kilter Glitch");
  });
});
