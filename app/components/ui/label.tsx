"use client";

import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";

import { cn } from "@/app/lib/utils";

function Label({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      className={cn(
        "text-[12px] font-normal uppercase leading-[2] tracking-[0.96px] text-(--on-primary-mute)",
        className,
      )}
      {...props}
    />
  );
}

export { Label };
