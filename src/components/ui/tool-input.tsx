"use client";

import { ArrowRight, LoaderCircle } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useI18n } from "@/components/i18n-provider";

interface ToolInputProps {
  label: string;
  placeholder: string;
  examples?: { label: string; value: string }[];
  submitLabel?: string;
  loading?: boolean;
  /** Optional instant validation; return an error message or null. */
  validate?: (value: string) => string | null;
  onSubmit: (value: string) => void;
  /** URL parameters that pre-fill and run the tool on load, first match wins. Default: the home-page search's ?q=. */
  queryParams?: string[];
  /** Puts a value into the field from outside (e.g. a "recently checked" chip); a new `key` applies it again. */
  prefill?: { value: string; key: number };
}

export function ToolInput({ label, placeholder, examples = [], submitLabel = "Go", loading, validate, onSubmit, queryParams = ["q"], prefill }: ToolInputProps) {
  const id = useId();
  const { w } = useI18n();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  // Adjust state while rendering when the prefill changes (React's recommended pattern, no effect).
  const [appliedPrefill, setAppliedPrefill] = useState<number | null>(null);
  if (prefill && prefill.key !== appliedPrefill) {
    setAppliedPrefill(prefill.key);
    setValue(prefill.value);
    setError(null);
  }

  function submit(v: string) {
    if (loading) return;
    const msg = validate?.(v) ?? (v.trim() ? null : w.parseErrors.empty);
    setError(msg);
    if (!msg) onSubmit(v.trim());
  }

  // Arriving from the home-page search (?q=...) or a share link: pre-fill and run once.
  const ranFromQuery = useRef(false);
  useEffect(() => {
    if (ranFromQuery.current) return;
    ranFromQuery.current = true;
    const params = new URLSearchParams(window.location.search);
    const q = queryParams.map((p) => params.get(p)).find(Boolean);
    if (q) {
      // Syncing once from the URL (an external source) on mount; the page itself is static.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setValue(q);
      submit(q);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    submit(value);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-border bg-surface p-5 text-left shadow-panel sm:p-6">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <div className="mt-2.5 flex flex-col gap-2.5 sm:flex-row">
        <input
          id={id}
          type="text"
          inputMode="url"
          autoComplete="off"
          spellCheck={false}
          value={value}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-err` : undefined}
          onChange={(e) => {
            setValue(e.target.value);
            if (error) setError(null);
          }}
          onPaste={(e) => {
            // Run immediately on paste into an empty box: the most common flow.
            const pasted = e.clipboardData.getData("text");
            if (!value && pasted.trim()) {
              e.preventDefault();
              setValue(pasted.trim());
              submit(pasted);
            }
          }}
          className="min-w-0 flex-1 field-pill px-5 py-3.5"
        />
        <button
          type="submit"
          aria-disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-fill px-7 py-3.5 font-medium text-white transition hover:bg-accent-fill-strong active:scale-[0.97] aria-disabled:opacity-70"
        >
          {loading ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> {w.working}
            </>
          ) : (
            <>
              {submitLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
      {/* Always mounted so screen readers hear the request start; the skeleton below is aria-hidden. */}
      <p role="status" className="sr-only">
        {loading ? w.working : ""}
      </p>
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-2 text-sm font-medium text-bad">
          {error}
        </p>
      )}
      {examples.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted">{w.tryLabel}</span>
          {examples.map((ex) => (
            <button
              key={ex.value}
              type="button"
              onClick={() => {
                setValue(ex.value);
                submit(ex.value);
              }}
              className="rounded-lg bg-surface-2 px-3 py-2.5 font-medium transition hover:bg-surface-3"
            >
              {ex.label}
            </button>
          ))}
        </div>
      )}
    </form>
  );
}
