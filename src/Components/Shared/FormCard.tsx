import type { FormEvent, ReactNode } from "react";

interface FormCardProps {
  children: ReactNode;
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
}

export function FormCard({ children, onSubmit }: FormCardProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-7 shadow-md shadow-black/10"
    >
      {children}
    </form>
  );
}
