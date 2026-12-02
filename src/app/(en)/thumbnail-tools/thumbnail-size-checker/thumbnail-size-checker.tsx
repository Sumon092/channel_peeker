"use client";

import { CircleCheck, CircleX, TriangleAlert, Upload } from "lucide-react";
import Image from "next/image";
import { useEffect, useId, useState } from "react";

// YouTube Help, "Add custom thumbnails" (answer 72431), checked December 1, 2026: recommended 3840×2160 for videos and
// 2160×3840 for Shorts, minimum width 640 (videos) or height 640 (Shorts), formats "such as JPG or PNG", 50 MB from a computer.
const RECOMMENDED_LONG = 3840;
const RECOMMENDED_SHORT = 2160;
const MIN_SIDE = 640;
const MAX_BYTES = 50 * 1024 * 1024;
const NAMED_TYPES = ["image/jpeg", "image/png"];

interface Checked {
  name: string;
  url: string;
  width: number;
  height: number;
  bytes: number;
  type: string;
}

type Status = "pass" | "warn" | "fail";

const fmtBytes = (b: number) => (b >= 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(2)} MB` : `${Math.round(b / 1024)} KB`);

function checks(c: Checked): { status: Status; text: string }[] {
  const ratio = c.width / c.height;
  const is169 = Math.abs(ratio - 16 / 9) < 0.01;
  const is916 = Math.abs(ratio - 9 / 16) < 0.01;
  const vertical = c.height > c.width;
  // Shorts thumbnails are judged on height, video thumbnails on width.
  const minSide = vertical ? c.height : c.width;
  const big = vertical ? c.width >= RECOMMENDED_SHORT && c.height >= RECOMMENDED_LONG : c.width >= RECOMMENDED_LONG && c.height >= RECOMMENDED_SHORT;
  const rec = vertical ? `${RECOMMENDED_SHORT}×${RECOMMENDED_LONG}` : `${RECOMMENDED_LONG}×${RECOMMENDED_SHORT}`;
  const kind = vertical ? "Shorts" : "video";
  const side = vertical ? "height" : "width";
  const typeName = c.type ? c.type.replace("image/", "").toUpperCase() : "Unknown";
  return [
    {
      status: minSide < MIN_SIDE ? "fail" : big ? "pass" : "warn",
      text:
        minSide < MIN_SIDE
          ? `${c.width}×${c.height}: below YouTube's minimum ${side} of ${MIN_SIDE} pixels for ${kind} thumbnails`
          : big
            ? `${c.width}×${c.height}: meets YouTube's recommended ${rec} for ${kind} thumbnails`
            : `${c.width}×${c.height}: accepted, but YouTube recommends ${rec} for ${kind} thumbnails and says larger is better`,
    },
    {
      status: is169 || is916 ? "pass" : "warn",
      text: is169
        ? "16:9 aspect ratio, which YouTube recommends for video thumbnails"
        : is916
          ? "9:16 aspect ratio, which YouTube recommends for Shorts thumbnails"
          : `Aspect ratio ${ratio.toFixed(2)}:1. YouTube recommends 16:9 for videos and 9:16 for Shorts`,
    },
    {
      status: c.bytes <= MAX_BYTES ? "pass" : "fail",
      text:
        c.bytes <= MAX_BYTES
          ? `${fmtBytes(c.bytes)}: under YouTube's 50 MB limit for uploads from a computer`
          : `${fmtBytes(c.bytes)}: over YouTube's 50 MB limit for uploads from a computer`,
    },
    {
      status: NAMED_TYPES.includes(c.type) ? "pass" : "warn",
      text: NAMED_TYPES.includes(c.type)
        ? `${typeName} format, one YouTube names`
        : `${typeName} format. YouTube names JPG and PNG, so convert to one of those to be safe`,
    },
  ];
}

const icon: Record<Status, { Icon: typeof CircleCheck; cls: string }> = {
  pass: { Icon: CircleCheck, cls: "text-good" },
  warn: { Icon: TriangleAlert, cls: "text-warn" },
  fail: { Icon: CircleX, cls: "text-bad" },
};

export function ThumbnailSizeChecker() {
  const id = useId();
  const [checked, setChecked] = useState<Checked | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => () => {
    if (checked) URL.revokeObjectURL(checked.url);
  }, [checked]);

  function onFile(file: File | undefined) {
    setError(null);
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => setChecked({ name: file.name, url, width: img.naturalWidth, height: img.naturalHeight, bytes: file.size, type: file.type });
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setError("That file couldn't be read as an image.");
    };
    img.src = url;
  }

  return (
    <div className="rounded-3xl border border-border bg-surface p-5 text-left shadow-panel sm:p-6">
      <label
        htmlFor={id}
        className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[var(--field-border)] bg-bg px-6 py-10 text-center transition hover:border-accent has-[:focus-visible]:border-accent has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-accent/20"
      >
        <Upload className="h-6 w-6 text-muted" aria-hidden="true" />
        <span className="font-medium">Choose your thumbnail image</span>
        <span className="text-sm text-muted">Checked right here in your browser, never uploaded</span>
        <input id={id} type="file" accept="image/*" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} />
      </label>

      {error && (
        <p role="alert" className="mt-3 text-sm font-medium text-bad">
          {error}
        </p>
      )}

      <div aria-live="polite">
      {checked && (
        <div className="mt-5 grid gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-surface-2">
              <Image src={checked.url} alt="Your thumbnail preview" fill unoptimized className="object-contain" />
            </div>
            <p className="mt-2 truncate text-xs text-muted">{checked.name}</p>
          </div>
          <ul className="space-y-2.5">
            {checks(checked).map((c) => {
              const { Icon, cls } = icon[c.status];
              return (
                <li key={c.text} className="flex items-start gap-2 text-sm">
                  <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${cls}`} aria-hidden="true" />
                  <span className="sr-only">{{ pass: "Pass", warn: "Warning", fail: "Fail" }[c.status]}: </span>
                  {c.text}
                </li>
              );
            })}
          </ul>
        </div>
      )}
      </div>
    </div>
  );
}
