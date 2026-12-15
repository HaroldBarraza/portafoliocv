export default function About() {
  return (
    <section id="sobre-mi" className="relative py-28 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-linear-to-r from-blue-500/30 via-cyan-500/30 to-purple-500/30 rounded-2xl blur opacity-40 group-hover:opacity-70 transition duration-500" />

          <div className="relative glass rounded-2xl p-8 md:p-12">
            <span className="text-xs font-semibold tracking-widest uppercase text-blue-300/80">
              01 — Sobre mí
            </span>

            <h2 className="mt-3 text-3xl md:text-4xl font-bold mb-8">
              <span className="text-white">Transformando ideas en</span>{" "}
              <span className="text-gradient">experiencias digitales</span>
            </h2>

            <div className="space-y-5 text-lg text-neutral-300 leading-relaxed">
              <p>
                Soy un desarrollador web con experiencia en la construcción de
                aplicaciones full stack. Me encanta aprender cosas nuevas y resolver
                problemas con código limpio.
              </p>
              <p>
                Fuera del trabajo disfruto de la lectura, el ejercicio y escuchar
                música. Creo que la curiosidad es la mejor herramienta de un
                desarrollador.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 pt-8 border-t border-white/10">
              <div>
                <div className="text-3xl font-bold text-white">+10</div>
                <div className="text-sm text-neutral-400 mt-1">Tecnologías</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">4+</div>
                <div className="text-sm text-neutral-400 mt-1">Proyectos</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">100%</div>
                <div className="text-sm text-neutral-400 mt-1">Dedicación</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}