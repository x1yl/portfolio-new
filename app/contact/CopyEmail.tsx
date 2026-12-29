"use client";

import { useState } from "react";
import { SITE } from "../lib/site";

export default function CopyEmail() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center rounded-[32px] border border-(--on-primary) bg-(--canvas-night) px-4 py-2 text-[11px] font-bold uppercase leading-none tracking-[0.96px] text-(--on-primary) transition-colors hover:bg-(--on-primary) hover:text-(--canvas-night)"
      aria-live="polite"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
