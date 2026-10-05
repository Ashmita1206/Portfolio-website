import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: "default" | "rose" | "teal" | "cream" | "amber" | "gold" | "blue" | "success" | "outline";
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
      "bg-[#2A2120] text-[#D0C5C0] border-[hsla(20,20%,85%,0.08)]",
    rose:
      "bg-[#C98CA2]/15 text-[#C98CA2] border-[#C98CA2]/30 shadow-[0_0_12px_rgba(201,140,162,0.2)]",
    cream:
      "bg-[#FCFBF9]/10 text-[#FCFBF9] border-[#FCFBF9]/30 shadow-[0_0_12px_rgba(252,251,249,0.15)]",
    amber:
      "bg-[#C98CA2]/15 text-[#C98CA2] border-[#C98CA2]/30 shadow-[0_0_12px_rgba(201,140,162,0.2)]",
    gold:
      "bg-[#FCFBF9]/15 text-[#FCFBF9] border-[#FCFBF9]/30",
    teal:
      "bg-[#C98CA2]/15 text-[#FCFBF9] border-[#C98CA2]/30",
    blue:
      "bg-[#2A2120] text-[#C98CA2] border-[#C98CA2]/30",
    success:
      "bg-[#85C497]/15 text-[#85C497] border-[#85C497]/30",
    outline:
      "bg-transparent text-[#D0C5C0] border-[hsla(20,20%,85%,0.15)]",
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