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
        "rounded-xl bg-[hsl(220,14%,10%)]/75 backdrop-blur-md border border-[hsla(0,0%,100%,0.08)] shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] transition-all duration-300",
        hoverGlow &&
          "hover:border-[hsla(185,85%,55%,0.35)] hover:bg-[hsl(220,12%,14%)]/85 hover:shadow-[0_12px_40px_rgba(0,0,0,0.45)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}