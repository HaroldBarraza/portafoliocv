import HeroBg from "./herobg";
import HeroSpotlight from "./HeroSpotlight";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <HeroBg />

      <div className="absolute inset-0 bg-grid-pattern animate-grid-pulse" aria-hidden="true" />
      <div className="absolute inset-0 bg-linear-to-b from-neutral-950/70 via-neutral-950/40 to-neutral-950/90" aria-hidden="true" />
      <div className="absolute inset-0 bg-noise opacity-[0.03] mix-blend-overlay pointer-events-none" aria-hidden="true" />

      <HeroSpotlight />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full glass text-sm text-blue-200/90">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75 animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-400" />
          </span>
          Disponible para nuevos proyectos
        </div>

        <p className="text-sm md:text-base font-medium text-blue-300/80 tracking-widest uppercase mb-4">
          Desarrollador Full Stack
        </p>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.05]">
          <span className="block text-white drop-shadow-[0_0_30px_rgba(59,130,246,0.5)]">
            Hola, soy
          </span>
          <span className="block mt-2 text-gradient">
            Harold Barraza
          </span>
        </h1>

        <p className="mt-8 text-lg md:text-xl text-neutral-300 max-w-2xl mx-auto leading-relaxed font-light">
          Construyo experiencias digitales que combinan{" "}
          <span className="text-white font-medium">rendimiento</span>,{" "}
          <span className="text-white font-medium">diseño</span> y{" "}
          <span className="text-white font-medium">código limpio</span>.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#proyectos"
            className="group relative px-8 py-3 rounded-xl bg-white text-neutral-950 font-semibold hover:bg-neutral-200 transition-all duration-300 hover:shadow-[0_0_40px_-5px_rgba(255,255,255,0.4)]"
          >
            Ver proyectos
            <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#contacto"
            className="px-8 py-3 rounded-xl glass glass-hover font-semibold text-white"
          >
            Contactarme
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/50" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}