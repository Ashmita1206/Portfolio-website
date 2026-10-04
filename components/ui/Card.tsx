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
      className={cn(
        "rounded-xl bg-[#1A1512]/85 backdrop-blur-md border border-[hsla(30,15%,85%,0.08)] shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] transition-all duration-300",
        hoverGlow &&
          "hover:border-[hsla(45,80%,90%,0.25)] hover:bg-[#241E1A]/90 hover:shadow-[0_12px_40px_rgba(0,0,0,0.65)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}