"use client";

import { cn } from "@/lib/utils";
import { forwardRef } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-[family-name:var(--font-body)] font-semibold tracking-wide transition-all duration-200 rounded-full",
          "hover:-translate-y-0.5 active:translate-y-0",
          {
            "bg-coral text-white hover:bg-coral-glow hover:shadow-lg hover:shadow-coral/25":
              variant === "primary",
            "bg-transparent border-2 border-ink/20 text-ink hover:border-coral hover:text-coral":
              variant === "outline",
            "bg-transparent text-ink hover:text-coral": variant === "ghost",
          },
          {
            "px-4 py-2 text-sm": size === "sm",
            "px-6 py-3 text-sm": size === "md",
            "px-8 py-4 text-base": size === "lg",
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
