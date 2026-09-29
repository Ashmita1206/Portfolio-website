import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  asChild?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  asChild = false,
  ...props
}: ButtonProps) {
  const Component = asChild ? "span" : "button";

  const sizeClasses = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base font-semibold",
  };

  const variantClasses = {
    primary:
      "bg-[#FCF1D0] text-[#0f1115] font-semibold shadow-[0_0_24px_rgba(252,241,208,0.25)] hover:bg-white hover:shadow-[0_0_36px_rgba(252,241,208,0.45)] active:scale-[0.98]",
    secondary:
      "bg-[hsl(220,12%,14%)]/70 text-[hsl(210,20%,98%)] border border-[hsla(0,0%,100%,0.08)] hover:bg-[hsl(220,12%,14%)] hover:border-[hsl(185,85%,55%)]/40 hover:text-[hsl(185,85%,55%)] active:scale-[0.98]",
    ghost:
      "text-[hsl(210,20%,98%)]/80 hover:text-[hsl(185,85%,55%)] hover:bg-[hsl(220,12%,14%)]/40 active:scale-[0.98]",
    outline:
      "border border-[hsl(185,85%,55%)]/40 text-[hsl(185,85%,55%)] hover:bg-[hsl(185,85%,55%)]/10 hover:border-[hsl(185,85%,55%)] active:scale-[0.98]",
  };

  return (
    <Component
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-mono transition-all duration-200 cursor-pointer disabled:pointer-events-none disabled:opacity-50 select-none",
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}