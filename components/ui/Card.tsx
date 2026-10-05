import React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hoverGlow?: boolean;
}

export default function Card({
  children,
  className = "",
  hoverGlow = true,
  ...props
}: CardProps) {
  return (
    <div
      data-card="true"
      data-hover-glow={hoverGlow ? "true" : "false"}
      className={cn(
        "rounded-xl bg-[#1E1716]/85 backdrop-blur-md border border-[hsla(20,20%,85%,0.08)] shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] transition-all duration-300",
        hoverGlow &&
          "hover:border-[#C98CA2]/40 hover:bg-[#2A2120]/90 hover:shadow-[0_12px_40px_rgba(201,140,162,0.15)] hover:translate-y-[-2px]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}