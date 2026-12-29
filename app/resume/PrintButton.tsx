"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 bg-transparent p-0 text-[13.008px] font-bold uppercase leading-[0.94] tracking-[1.17px] text-(--on-primary) transition-opacity hover:opacity-60"
    >
      Print
    </button>
  );
}
