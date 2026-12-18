import { Eye, LockKeyhole, Mail } from "lucide-react";

import iconGoogle from "@/assets/icon_google.png";
import { ButtonForm } from "@/Components/Shared/ButtonForm";
import { FormCard } from "@/Components/Shared/FormCard";
import { FormField } from "@/Components/Shared/FormField";

export function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 pt-40">
      <FormCard>


        <h2 className="text-2xl mb-7 mt-2 font-medium">Login</h2>

        <div className="flex flex-col gap-4">
          <FormField
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="email@gmail.com"
            iconL={<Mail className="h-4 w-4" />}
          />

            

          <FormField
            label="Senha"
            type="password"
            autoComplete="current-password"
            placeholder="******"
            iconL={<LockKeyhole className="h-4 w-4" />}
            iconR={<Eye  size={18} />}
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

          <div className="mt-2 flex justify-center">
            <p className="text-sm font-medium text-stone-400">
              Não tem uma conta ?
              <span className="text-primary ml-1 cursor-pointer">
                Cadastrar-se
              </span>
            </p>
          </div>
        </div>
      </FormCard>
    </div>
  );
}
