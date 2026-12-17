import { FormCard } from "@/Components/Shared/FormCard";
import { FormField } from "@/Components/Shared/FormField";

export function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 pt-40">
      <FormCard>
        <div className="flex flex-col gap-4">
          <FormField label="Email" placeholder="email@gmail.com" />
          <FormField label="Senha" placeholder="******" />
        </div>
      </FormCard>
    </div>
  );
}
