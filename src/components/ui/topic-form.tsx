"use client";

import { ArrowRight, LoaderCircle } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { useInitialQuery } from "@/components/ui/use-initial-query";

interface TopicFormProps {
  label: string;
  placeholder: string;
  submitLabel: string;
  loading?: boolean;
  /** Run immediately when arriving with ?q= (home search). Keep off for AI tools so a landing never spends a daily generation. */
  autoRun?: boolean;
  /** Footnote under the form; defaults to the AI-generation disclaimer. */
  note?: string;
  onSubmit: (topic: string) => void;
}

/** Shared input for topic-based tools (AI generators and keyword tools): a short topic, not a YouTube link. */
export function TopicForm({ label, placeholder, submitLabel, loading, autoRun = false, note, onSubmit }: TopicFormProps) {
  const id = useId();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  useInitialQuery((q) => {
    setValue(q);
    if (autoRun && q.trim().length >= 3) onSubmit(q.trim());
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // Enter from the input bypasses the disabled button; each submit costs an AI generation.
    if (loading) return;
    const topic = value.trim();
    if (topic.length < 3) {
      setError("Describe your video topic in a few words first.");
      return;
    }
    setError(null);
    onSubmit(topic);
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
          autoComplete="off"
          maxLength={200}
          value={value}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-err` : undefined}
          onChange={(e) => {
            setValue(e.target.value);
            if (error) setError(null);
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
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> Generating…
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
        {loading ? "Generating…" : ""}
      </p>
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-2 text-sm font-medium text-bad">
          {error}
        </p>
      )}
      <p className="mt-3 text-xs text-muted">
        {note ?? "Free AI generations are limited to 10 per day. Your topic is sent to Google's Gemini API to generate suggestions and isn't stored by us."}
      </p>
    </form>
  );
}
