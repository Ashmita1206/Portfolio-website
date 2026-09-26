import React from "react";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  className?: string;
}

export default function Badge({ children, className = "", ...props }: BadgeProps) {
  return (
    <span
      className={`bg-[hsl(220,12%,14%)] text-[hsl(185,85%,55%)] border border-[hsla(0,0%,100%,0.08)] font-mono text-xs px-2 py-0.5 rounded ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}