import "./App.css";

import videoSrc from "./assets/video.mp4";
import { Header } from "./Components/layout/Header";

function App() {
  return (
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
            Alugue ferramentas, eletrônicos e equipamentos perto de você ou gere
            renda extra com itens parados na sua casa.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button className="cursor-pointer rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/90">
              Explorar catálogo
            </button>
            <button className="cursor-pointer rounded-full border border-white/40 bg-black/30 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10">
              Anunciar um item
            </button>
          </div>
        </div>

        {/* Espaço inferior para manter o alinhamento vertical */}
        <div className="h-4" />
      </div>
    </section>
  );
}

export default App;
