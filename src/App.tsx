import "./App.css";

import videoSrc from "./assets/video.mp4";

function App() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <video className="absolute inset-0 h-full w-full object-cover" autoPlay loop muted playsInline>
        <source src={videoSrc} type="video/mp4" />
        Seu navegador não suporta a reprodução deste vídeo.
      </video>
    </section>
  );
}

export default App;
