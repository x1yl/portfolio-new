"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/app/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[32px] border border-(--on-primary) bg-(--canvas-night) text-[13.008px] font-bold uppercase leading-[0.94] tracking-[1.17px] text-(--on-primary) no-underline transition-[background-color,color,opacity] disabled:pointer-events-none disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white [&_svg]:pointer-events-none [&_svg]:size-4",
  {
    variants: {
      variant: {
        default: "hover:bg-(--on-primary) hover:text-(--canvas-night)",
        secondary: "border-(--hairline-on-dark) hover:border-(--on-primary)",
        outline: "hover:bg-(--on-primary) hover:text-(--canvas-night)",
        ghost: "border-transparent hover:border-(--on-primary)",
      },
      size: {
        default: "h-[50px] px-6 py-[18px]",
        sm: "h-10 px-[18px] text-[11px] tracking-[0.96px]",
        lg: "h-[56px] px-8",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

const Button = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> &
    VariantProps<typeof buttonVariants> & {
      asChild?: boolean;
    }
>(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
});

Button.displayName = "Button";

export { Button, buttonVariants };
