"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/app/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-[32px] border px-3 py-1 text-[11px] font-bold uppercase leading-none tracking-[0.96px] transition-colors",
  {
    variants: {
      variant: {
        default: "border-(--on-primary) bg-(--on-primary) text-(--canvas-night)",
        secondary: "border-(--hairline-on-dark) bg-transparent text-(--on-primary)",
        outline: "border-(--hairline-on-dark) bg-transparent text-(--on-primary)",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
