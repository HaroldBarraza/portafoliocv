export default function Contact() {
  return (
    <section id="contacto" className="relative py-28 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold tracking-widest uppercase text-blue-300/80">
            04 — Contacto
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold">
            Hablemos de <span className="text-gradient">tu proyecto</span>
          </h2>
          <p className="mt-4 text-neutral-400 leading-relaxed">
            ¿Tienes un proyecto en mente o quieres charlar? Escríbeme y te respondo lo antes posible.
          </p>
        </div>

        <div className="relative group">
          <div className="absolute -inset-0.5 bg-linear-to-r from-blue-500/30 via-cyan-500/30 to-purple-500/30 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500" />

          <form
            action="https://formspree.io/f/TU_ID"
            method="POST"
            className="relative glass rounded-2xl p-8 space-y-5 text-left"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-neutral-300 mb-2">
                Nombre
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Tu nombre"
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-400/50 focus:bg-white/10 transition-all"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-300 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="tu@email.com"
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-400/50 focus:bg-white/10 transition-all"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-neutral-300 mb-2">
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Cuéntame sobre tu proyecto..."
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-400/50 focus:bg-white/10 transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-white text-neutral-950 font-semibold py-3.5 rounded-xl hover:bg-neutral-200 transition-all duration-300 hover:shadow-[0_0_40px_-5px_rgba(255,255,255,0.4)]"
            >
              Enviar mensaje
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}