import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonFormProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  icon?: ReactNode;
  title: string;
}

const variantClasses = {
  primary: "bg-primary text-white hover:brightness-95",
  secondary: "bg-secondary text-white hover:brightness-95",
  ghost: "border border-stone-300 bg-white text-stone-800 hover:bg-stone-50",
};

const baseClasses =
  "flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition";

export function ButtonForm({
  variant = "primary",
  title,
  type = "button",
  icon,
  className = "",
  ...rest
}: ButtonFormProps) {
  return (
    <button
      type={type}
      {...rest}
      className={[baseClasses, variantClasses[variant], className]
        .filter(Boolean)
        .join(" ")}
    >
      {icon && icon}
      <span>{title}</span>
    </button>
  );
}
