"use client";

import * as React from "react";

import { cn } from "@/app/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-12 w-full rounded-xs border border-(--hairline-on-dark) bg-(--canvas-night) px-4 py-3 text-base text-(--on-primary) placeholder:text-(--on-primary-mute) placeholder:opacity-45 outline-none transition-[border-color] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:border-(--on-primary)",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
