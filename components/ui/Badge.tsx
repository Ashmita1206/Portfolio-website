import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: "default" | "teal" | "cream" | "amber" | "gold" | "blue" | "success" | "outline";
  className?: string;
}

export default function Badge({
  children,
  variant = "default",
  className = "",
  ...props
}: BadgeProps) {
  const variantClasses = {
    default:
      "bg-[#241E1A] text-[#C5BDB5] border-[hsla(30,15%,85%,0.08)]",
    teal:
      "bg-[#D4B595]/15 text-[#FCF1D0] border-[#D4B595]/30 shadow-[0_0_12px_rgba(212,181,149,0.15)]",
    cream:
      "bg-[#FCF1D0]/10 text-[#FCF1D0] border-[#FCF1D0]/30 shadow-[0_0_12px_rgba(252,241,208,0.15)]",
    amber:
      "bg-[#D4B595]/15 text-[#D4B595] border-[#D4B595]/30 shadow-[0_0_12px_rgba(212,181,149,0.15)]",
    gold:
      "bg-[#C5A880]/15 text-[#C5A880] border-[#C5A880]/30",
    blue:
      "bg-[#241E1A] text-[#D4B595] border-[#D4B595]/30",
    success:
      "bg-[#78B887]/15 text-[#78B887] border-[#78B887]/30",
    outline:
      "bg-transparent text-[#C5BDB5] border-[hsla(30,15%,85%,0.15)]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-tight transition-colors",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}