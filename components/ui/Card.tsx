import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className = "", ...props }: CardProps) {
  return (
    <div
      className={`bg-[hsl(220,14%,10%)]/65 backdrop-blur-md border border-[hsla(0,0%,100%,0.08)] shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] hover:border-[hsla(185,85%,55%,0.3)] hover:bg-[hsl(220,12%,14%)]/80 duration-200 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}