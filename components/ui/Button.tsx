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
      "bg-[#FCF1D0] text-[#0B0806] font-semibold shadow-[0_0_24px_rgba(252,241,208,0.25)] hover:bg-[#fff9e6] hover:shadow-[0_0_36px_rgba(252,241,208,0.45)] active:scale-[0.98]",
    secondary:
      "bg-[#1A1512]/90 text-[#FDFBF7] border border-[hsla(30,15%,85%,0.12)] hover:bg-[#241E1A] hover:border-[#FCF1D0]/40 hover:text-[#FCF1D0] active:scale-[0.98]",
    ghost:
      "text-[#C5BDB5] hover:text-[#FCF1D0] hover:bg-[#241E1A]/60 active:scale-[0.98]",
    outline:
      "border border-[#D4B595]/40 text-[#FCF1D0] hover:bg-[#FCF1D0]/10 hover:border-[#FCF1D0] active:scale-[0.98]",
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