import iconGoogle from "@/assets/icon_google.png";
import { ButtonForm } from "@/Components/Shared/ButtonForm";
import { FormCard } from "@/Components/Shared/FormCard";
import { FormField } from "@/Components/Shared/FormField";

export function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 pt-40">
      <FormCard>
        <div className="flex flex-col gap-4">
          <FormField
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="email@gmail.com"
          />

          <FormField
            label="Senha"
            type="password"
            autoComplete="current-password"
            placeholder="******"
          />

          <ButtonForm
            type="submit"
            title="Entrar"
            variant="primary"
            className="mt-2"
          />

          <div className="my-1 flex items-center gap-3">
            <div className="h-px flex-1 bg-stone-200" />
            <span className="text-xs font-medium text-stone-400">OU</span>
            <div className="h-px flex-1 bg-stone-200" />
          </div>

          <ButtonForm
            title="Continuar com o Google"
            variant="ghost"
            icon={<img src={iconGoogle} alt="Google" className="h-5 w-5" />}
          />

          <div className="flex  justify-center mt-2">
            <p className="text-sm font-medium text-stone-400">Não tem uma conta ?<span className="text-primary cursor-pointer ml-1">Cadastrar-se</span></p>
          </div>
        </div>
      </FormCard>
    </div>
  );
}
