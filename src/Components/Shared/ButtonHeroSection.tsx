import type { ButtonHTMLAttributes } from "react";

interface ButtonHeroSectionProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
}

const variantClasses = {
  primary: "bg-primary",
  secondary: "bg-secondary ",
  ghost: "rounded-lg bg-transparent",
};

const baseClasses =
  " cursor-pointer rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10";

export function ButtonHeroSection({
  variant = "primary",
  type = "button",
  className = "",
  children,
  ...props
}: ButtonHeroSectionProps) {
  return (
    <button
      type={type}
      {...props}
      className={[baseClasses, variantClasses[variant], className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </button>
  );
}
