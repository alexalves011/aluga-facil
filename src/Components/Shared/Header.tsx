import { PlusCircle, ShoppingBag, User } from "lucide-react";

export function Header() {
  return (
    <header className="flex items-center justify-between">
      <nav className="hidden gap-6 text-sm font-medium md:flex">
        <a href="#" className="hover:opacity-80">
          Explorar itens
        </a>
        <a href="#" className="hover:opacity-80">
          Categorias
        </a>
        <a href="#" className="hover:opacity-80">
          Como funciona
        </a>
      </nav>

      <span className="text-xl font-bold tracking-wider uppercase">
        AlugaFácil
      </span>

      <div className="flex items-center gap-4 text-sm font-medium">
        <button className="cursor-pointer hover:opacity-80">
          <User />
        </button>
        <button className="cursor-pointer hover:opacity-80">
          <PlusCircle />
        </button>
        <button className="cursor-pointer hover:opacity-80">
          <ShoppingBag />
        </button>
      </div>
    </header>
  );
}
