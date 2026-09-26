import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  asChild?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  className = "",
  asChild = false,
  ...props
}: ButtonProps) {
  const Component = asChild ? "span" : "button";

  const baseClasses = "transition-all duration-200 transform hover:scale-[0.98] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(185,85%,55%)]/50 disabled:opacity-50 disabled:pointer-events-none";

  const variantClasses = {
    primary: `bg-[hsl(185,85%,55%)] text-[#0f1115] hover:opacity-90 ${baseClasses}`,
    secondary: `bg-[hsl(220,12%,14%)]/50 text-[hsl(210,20%,98%)] border border-[hsla(0,0%,100%,0.08)] hover:bg-[hsl(220,12%,14%)]/70 ${baseClasses}`,
    ghost: `text-[hsl(210,20%,98%)] hover:bg-[hsl(220,12%,14%)]/20 ${baseClasses}`
  };

  return (
    <Component className={`${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </Component>
  );
}