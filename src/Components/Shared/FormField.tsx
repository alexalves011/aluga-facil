import type { ComponentProps, ReactNode } from "react";

interface FormFieldProps extends ComponentProps<"input"> {
  label?: string;
  error?: string;
  iconL?: ReactNode;
  iconR?: ReactNode;
}

export function FormField({
  label,
  error,
  iconL,
  iconR,
  ...rest
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label
          htmlFor={rest.id ?? rest.name}
          className="block text-sm font-medium text-stone-800"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {iconL && (
          <span className="pointer-events-none absolute left-3.5 flex items-center text-stone-400">
            {iconL}
          </span>
        )}

        <input
          id={rest.id ?? rest.name}
          {...rest}
          className={[
            "bg-background w-full rounded-xl border py-2.5 pr-3.5 text-sm text-stone-900 transition outline-none placeholder:text-stone-400",
            iconL ? "pl-10" : "pl-3.5",
            error
              ? "border-red-500 focus:border-red-500"
              : "focus:border-primary border-stone-300",
            rest.className,
          ]
            .filter(Boolean)
            .join(" ")}
        />

        {iconR && (
          <span className="absolute right-3.5 z-10 flex items-center text-stone-400">
            {iconR}
          </span>
        )}
      </div>

      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
