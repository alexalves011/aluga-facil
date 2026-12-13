import "./App.css";

import { ChevronLeft, ChevronRight } from "lucide-react";

import Viagem from "@/assets/Categoria-assets/categoria-Camping-Viagem.png";
import CasaLimpeza from "@/assets/Categoria-assets/categoria-Casa-Limpeza.png";
import Eletronicos from "@/assets/Categoria-assets/categoria-Eletronicos-Audio.png";
import Ferramentas from "@/assets/Categoria-assets/categoria-Ferramentas-Construcao.png";
import categoriaGameImg from "@/assets/Categoria-assets/categoria-Games-Consoles.png";

import videoSrc from "./assets/video.mp4";
import { CategoryCard } from "./Components/CategoryCard";
import { Header } from "./Components/layout/Header";
function App() {
  return (
    <>
      <section className="relative h-screen w-full overflow-hidden bg-black text-white">
        {/* Vídeo de fundo em tela cheia */}
        <video
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={videoSrc} type="video/mp4" />
        </video>

        {/* Camada de contraste para leitura dos textos */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/20" />

        {/* Conteúdo sobreposto (Navbar + Hero Copy) */}
        <div className="relative z-10 flex h-full flex-col justify-between px-8 py-6 md:px-16 md:py-10">
          {/* Header transparente no topo */}

          <Header />

          {/* Bloco principal à esquerda (estilo Orbea) */}
          <div className="my-auto max-w-xl space-y-5">
            <h1 className="text-4xl leading-tight font-bold tracking-tight md:text-6xl">
              Tudo o que você precisa, sem precisar comprar.
            </h1>
            <p className="text-base text-white/85 md:text-lg">
              Alugue ferramentas, eletrônicos e equipamentos perto de você ou
              gere renda extra com itens parados na sua casa.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button className="bg-primary hover:bg-primary/90 cursor-pointer rounded-full px-6 py-3 text-sm font-semibold text-white transition">
                Explorar catálogo
              </button>
              <button className="cursor-pointer rounded-full border border-white/40 bg-secondary px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10">
                Anunciar um item
              </button>
            </div>
          </div>

          {/* Espaço inferior para manter o alinhamento vertical */}
          <div className="h-4" />
        </div>
      </section>

      <section className="relative z-10 -mt-10 rounded-t-3xl bg-white pt-10">
        <div className="mr-10 mb-12 ml-10 flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-orange-600 md:text-3xl">
            Explore por Categorias
          </h2>

          <div>
            <button className="cursor-pointer">
              <ChevronLeft />
            </button>
            <button className="cursor-pointer">
              <ChevronRight />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="flex gap-14">
            <CategoryCard title="Games" imagem={categoriaGameImg} />
            <CategoryCard title="Camping" imagem={Viagem} />
            <CategoryCard title="Casa" imagem={CasaLimpeza} />
            <CategoryCard title="Eletronicos" imagem={Eletronicos} />
            <CategoryCard title="Ferramentas" imagem={Ferramentas} />
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
