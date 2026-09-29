import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: "default" | "teal" | "cream" | "blue" | "success" | "outline";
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
      "bg-[hsl(220,12%,14%)] text-[hsl(215,12%,70%)] border-[hsla(0,0%,100%,0.08)]",
    teal:
      "bg-[hsl(185,85%,55%)]/10 text-[hsl(185,85%,55%)] border-[hsl(185,85%,55%)]/30 shadow-[0_0_12px_rgba(34,211,238,0.15)]",
    cream:
      "bg-[#FCF1D0]/10 text-[#FCF1D0] border-[#FCF1D0]/30 shadow-[0_0_12px_rgba(252,241,208,0.15)]",
    blue:
      "bg-[hsl(217,91%,60%)]/10 text-[hsl(217,91%,60%)] border-[hsl(217,91%,60%)]/30",
    success:
      "bg-[hsl(142,71%,45%)]/10 text-[hsl(142,71%,45%)] border-[hsl(142,71%,45%)]/30",
    outline:
      "bg-transparent text-[hsl(215,12%,70%)] border-[hsla(0,0%,100%,0.12)]",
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