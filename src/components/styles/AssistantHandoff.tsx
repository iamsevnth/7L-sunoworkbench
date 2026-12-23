import { useEffect, useId, useState } from "react";
import type { PromptCandidate } from "../../lib/suno/types.ts";
import { assistantRequest, checkAssistantAnswer } from "../../lib/ai/handoff.ts";
import type { AiCheck, AiRewriteMode } from "../../lib/ai/check.ts";
import { copyToClipboard } from "../../lib/browser/clipboard.ts";
import Icon from "../icons/Icon.tsx";

const BTN = "h-8 px-3 rounded-[var(--r-md)] border border-[var(--border)] text-xs text-[var(--fg)] hover:bg-[var(--bg-subtle)]";

/**
 * Reword with the user's own AI assistant (Brave Leo, Microsoft Copilot, ChatGPT, Claude...). Websites can't
 * call those assistants, so this is copy and paste: the Workbench sends nothing, and a pasted answer is shown
 * only after it passes the Workbench checks. Everything here is labeled as AI.
 */
export default function AssistantHandoff({ prompt: base, styles, onUse }: {
  prompt: PromptCandidate;
  /** The wording the card shows now (original, rephrased or an earlier answer); this is what gets reworded. */
  styles: string;
  /** Shows the checked answer as this card's wording. */
  onUse: (text: string, mode: AiRewriteMode) => void;
}) {
  // The request and the check both use the wording on screen, so Copy Request matches what the user sees.
  const prompt = styles === base.styles ? base : { ...base, styles };
  const [mode, setMode] = useState<AiRewriteMode>("polish");
  const [answer, setAnswer] = useState("");
  const [copied, setCopied] = useState<"" | "ok" | "blocked">("");
  const [check, setCheck] = useState<AiCheck | null>(null);
  const answerId = useId();
  // A check is for the wording and mode it was made against; new wording or mode needs a new check.
  useEffect(() => setCheck(null), [styles, mode]);

  async function copyRequest() {
    setCopied((await copyToClipboard(assistantRequest(prompt, prompt.styles, mode))) ? "ok" : "blocked");
  }

  function checkAnswer() {
    setCheck(
      answer.trim()
        ? checkAssistantAnswer(answer, prompt, base, mode)
        : { ok: false, text: "", problems: ["paste the assistant's answer first"] }
    );
  }

  return (
    <details data-testid="assistant-handoff" className="mx-4 mb-3 rounded-[var(--r-md)] border border-[var(--tile-violet-fg)] bg-[var(--tile-violet-bg)] text-xs text-[var(--fg-muted)]">
      <summary className="flex cursor-pointer items-center gap-2 p-3 text-[var(--fg)] font-medium">
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--tile-violet-fg)] px-2 py-0.5 text-[11px] font-semibold text-white">
          <Icon name="sparkles" size={12} /> AI
        </span>
        Polish or reword with your own AI assistant (ChatGPT, Claude, Copilot, Leo…)
      </summary>
      <div className="flex flex-col gap-3 px-3 pb-3">
        <p className="m-0 leading-relaxed">
          Works in any browser. The Workbench sends nothing: you copy a request, paste it into the assistant you choose, and paste
          its answer back here. <strong className="text-[var(--fg)]">What you paste into an assistant goes to that company's service</strong>{" "}
          (Brave, Microsoft, OpenAI, Anthropic…), unless it runs a model on your own computer.
        </p>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="AI rewrite mode">
          <button
            type="button"
            aria-pressed={mode === "polish"}
            onClick={() => { setMode("polish"); setCopied(""); }}
            className={`h-7 px-2.5 rounded-[var(--r-md)] border text-[11px] font-medium transition-colors ${
              mode === "polish"
                ? "border-[var(--tile-violet-fg)] bg-[var(--tile-violet-fg)] text-white"
                : "border-[var(--border)] text-[var(--fg)] hover:bg-[var(--bg-subtle)]"
            }`}
          >
            v6.1 Producer Polish
          </button>
          <button
            type="button"
            aria-pressed={mode === "strict"}
            onClick={() => { setMode("strict"); setCopied(""); }}
            className={`h-7 px-2.5 rounded-[var(--r-md)] border text-[11px] font-medium transition-colors ${
              mode === "strict"
                ? "border-[var(--tile-violet-fg)] bg-[var(--tile-violet-fg)] text-white"
                : "border-[var(--border)] text-[var(--fg)] hover:bg-[var(--bg-subtle)]"
            }`}
          >
            Strict Reword
          </button>
          <span className="text-[11px] text-[var(--fg-muted)]">
            {mode === "polish"
              ? "Natural v6.1 producer prose with your brief & Exclude context; still checks BPM, length, brief anchors, and genre safety."
              : "Rewords sentence structure only; keeps 80%+ of the exact original detail words and blocks added sounds."}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-[var(--fg)]">1.</span>
          <button type="button" className={BTN} onClick={() => void copyRequest()}>Copy Request</button>
          <span role="status" aria-live="polite">
            {copied === "ok" && "Copied. Paste it into your assistant."}
            {copied === "blocked" && "Clipboard blocked. Allow clipboard access for this site and try again."}
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={answerId} className="text-[var(--fg)]">
            <span className="font-semibold">2.</span> Paste the assistant's answer
          </label>
          <textarea id={answerId} value={answer} rows={4}
            onChange={(e) => { setAnswer(e.target.value); setCheck(null); }}
            className="w-full rounded-[var(--r-md)] border border-[var(--border)] bg-[var(--input-bg)] p-2 text-sm text-[var(--fg)]" />
          <div>
            <button type="button" className={BTN} onClick={checkAnswer}>Check Answer</button>
          </div>
        </div>

        <div role="status" aria-live="polite">
          {check && !check.ok && (
            <p className="m-0" data-testid="assistant-rejected">
              Not used: {check.problems.join("; ")}. The prompt above is unchanged.
            </p>
          )}
          {check?.ok && (
            <div data-testid="assistant-accepted" className="flex flex-col gap-2">
              <p className="m-0 font-semibold text-[var(--fg)]">
                AI wording from your assistant · passed the Workbench checks · {check.text.length} characters
              </p>
              <div>
                <button type="button" className={`${BTN} font-semibold`} onClick={() => onUse(check.text, mode)}>Use This Wording</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </details>
  );
}
