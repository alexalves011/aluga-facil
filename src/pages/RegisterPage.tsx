import { Eye, LockKeyhole, Mail, User } from "lucide-react";

import iconGoogle from "@/assets/icon_google.png";
import { ButtonForm } from "@/Components/Shared/ButtonForm";
import { FormCard } from "@/Components/Shared/FormCard";
import { FormField } from "@/Components/Shared/FormField";

export function RegisterPage() {
  return (
    <>
      <div className="flex min-h-screen flex-col items-center justify-center px-4 pt-25">
        <FormCard>
          <h2 className="mt-2 mb-7 text-2xl font-medium">Cadastrar-se</h2>

          <div className="flex flex-col gap-4">
            {" "}
            <FormField
              placeholder="Alex Alves da Silva"
              label="Nome"
              type="text"
              iconL={<User size={16} />}
            />
            <FormField
              placeholder="Exemplo@gemail.com"
              label="Email"
              type="email"
              iconL={<Mail size={16} />}
            />
            <FormField
              placeholder="********"
              label="Senha"
              type="password"
              iconL={<LockKeyhole size={16} />}
              iconR={<Eye size={16} />}
            />
            <FormField
              placeholder="********"
              label="Confirma sua Senha"
              type="password"
              iconL={<LockKeyhole size={16} />}
              iconR={<Eye size={16} />}
            />
            <ButtonForm title="Cadastrar" variant="primary" />
            <div className="my-1 flex items-center gap-3">
              <div className="h-px flex-1 bg-stone-200"></div>
              <span className="text-sm font-medium text-stone-400">OU</span>
              <div className="h-px flex-1 bg-stone-200"></div>
            </div>
            <ButtonForm
              title="Continuar com o Google"
              variant="ghost"
              icon={<img src={iconGoogle} className="h-5 w-5" />}
            />
            <div className="mt-2 flex justify-center">
              <p className="text-sm font-medium text-stone-400">
                Já tem uma conta ?
                <span className="text-primary ml-1 cursor-pointer">Entrar</span>
              </p>
            </div>
          </div>
        </FormCard>
      </div>
    </>
  );
}
