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
      "bg-[#C98CA2] text-[#120E0D] font-semibold shadow-[0_0_24px_rgba(201,140,162,0.35)] hover:bg-[#d69fb2] hover:shadow-[0_0_36px_rgba(201,140,162,0.55)] active:scale-[0.98]",
    secondary:
      "bg-[#1E1716]/90 text-[#FDFBF7] border border-[hsla(20,20%,85%,0.12)] hover:bg-[#2A2120] hover:border-[#C98CA2]/50 hover:text-[#C98CA2] active:scale-[0.98]",
    ghost:
      "text-[#D0C5C0] hover:text-[#C98CA2] hover:bg-[#2A2120]/60 active:scale-[0.98]",
    outline:
      "border border-[#C98CA2]/40 text-[#F5EBE6] hover:bg-[#C98CA2]/15 hover:border-[#C98CA2] active:scale-[0.98]",
  };

  return (
    <Component
      data-button-variant={variant}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-mono transition-all duration-200 cursor-pointer disabled:pointer-events-none disabled:opacity-50 select-none hover:translate-y-[-2px] active:translate-y-0",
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