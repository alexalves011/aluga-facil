import { Menu, PlusCircle, ShoppingBag, User } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import Logo from "@/assets/Logo_AlugaFaci.png";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 20);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const showSolidHeader = !isHome || isScrolled;

  return (
    <header
      className={`fixed top-0 left-0 z-50 flex h-18 w-full items-center justify-between px-8 transition-all duration-300 md:px-14 ${
        showSolidHeader
          ? "bg-white text-stone-900 shadow-sm backdrop-blur-md"
          : "bg-transparent text-white"
      }`}
    >
      <div className="flex items-center gap-6">
        <button
          type="button"
          aria-label="Abrir menu"
          className="cursor-pointer transition-opacity hover:opacity-80 md:hidden"
        >
          <Menu size={20} strokeWidth={1.75} />
        </button>

        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link to="/catalogo" className="transition-opacity hover:opacity-80">
            Explorar itens
          </Link>
          <a href="#categorias" className="transition-opacity hover:opacity-80">
            Categorias
          </a>
          <a
            href="#como-funciona"
            className="transition-opacity hover:opacity-80"
          >
            Como funciona
          </a>
        </nav>
      </div>

      <Link to="/" className="transition-opacity hover:opacity-90">
        <img
          src={Logo}
          alt="AlugaFácil"
          className={`h-12 w-auto object-contain transition-all duration-300 ${
            showSolidHeader ? "" : "brightness-0 invert"
          }`}
        />
      </Link>

      <div className="flex items-center gap-4 text-sm font-medium">
        <button
          type="button"
          aria-label="Minha conta"
          className="cursor-pointer transition-opacity hover:opacity-80"
        >
          <User size={20} strokeWidth={1.75} />
        </button>
        <button
          type="button"
          aria-label="Anunciar um item"
          className="cursor-pointer transition-opacity hover:opacity-80"
        >
          <PlusCircle size={20} strokeWidth={1.75} />
        </button>
        <button
          type="button"
          aria-label="Sacola de aluguel"
          className="cursor-pointer transition-opacity hover:opacity-80"
        >
          <ShoppingBag size={20} strokeWidth={1.75} />
        </button>
      </div>
    </header>
  );
}
