import type { ComponentProps } from "react";

interface FormFieldProps extends ComponentProps<"input"> {
  label?: string;
  error?: string;
}

export function FormField({ label, error, ...rest }: FormFieldProps) {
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

      <input
        id={rest.id ?? rest.name}
        {...rest}
        className={[
          "bg-background w-full rounded-xl border px-3.5 py-2.5 text-sm text-stone-900 transition outline-none placeholder:text-stone-400",
          error
            ? "border-red-500 focus:border-red-500"
            : "focus:border-primary border-stone-300",
          rest.className,
        ]
          .filter(Boolean)
          .join(" ")}
      />

      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
