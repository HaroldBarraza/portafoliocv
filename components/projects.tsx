const Project = [
  {
    title: "SGAF — Sistema de Gestión Académica",
    description:
      "Aplicación web Full Stack para la gestión de procesos académicos y administrativos de una institución educativa. Incluye autenticación mediante JWT, control de acceso basado en roles, gestión de usuarios, módulos administrativos y operaciones CRUD, con integración entre frontend y backend.",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Zustand", "Zod", "NestJS", "PostgreSQL", "Prisma", "JWT", "REST API"],
    demo: "https://edufront-pqh6i88fk-harolds-projects-a73372ca.vercel.app/",
    repository: "https://github.com/HaroldBarraza/institucionEdu",
    backendRepository: "https://github.com/HaroldBarraza/edufront",
  },
  {
    title: "Help Desk Interno — Sistema de Gestión de Tickets",
    description:
      "Aplicación web Full Stack desarrollada colaborativamente para administrar incidencias y solicitudes de soporte interno. Incluye autenticación JWT, control de acceso basado en roles, asignación y seguimiento de tickets, comentarios, notificaciones en tiempo real y un dashboard de métricas.",
    tags: ["React", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "JWT", "Socket.io", "Tailwind CSS", "React Hook Form", "Zod", "Recharts", "Scrum"],
    demo: "https://proyecto-final-scrum-front-end.vercel.app/login",
    repository: "https://github.com/eugeniofeliz15-dev/Proyecto-Final-SCRUM",
    backendRepository: null,
  },
  {
    title: "DevMark — Plataforma de Marcadores Web",
    description:
      "Aplicación web para guardar, organizar y administrar enlaces de interés. Permite registrar usuarios, guardar sitios web, clasificarlos mediante etiquetas y realizar búsquedas. Integra autenticación con GitHub, operaciones CRUD y extracción automática de metadatos de páginas web.",
    tags: ["Next.js", "TypeScript", "React", "Prisma", "PostgreSQL", "NextAuth.js", "GitHub OAuth", "Vercel"],
    demo: "",
    repository: "https://github.com/HaroldBarraza/DevMark/tree/main/devmark",
    video: "https://youtu.be/fo2lX4Vp9V8",
  },
  {
    title: "MovieBox — Plataforma de Reseñas de Películas",
    description:
      "Aplicación web desarrollada para gestionar información y reseñas de películas. Implementa autenticación de usuarios, operaciones CRUD y persistencia de datos en PostgreSQL, siguiendo una arquitectura basada en el patrón MVC. Proyecto realizado colaborativamente utilizando Git y GitHub.",
    tags: ["C#", "ASP.NET MVC", "PostgreSQL", "Git", "GitHub"],
    demo: "",
    repository: "https://github.com/HaroldBarraza/MovieBox",
  },
];

export default function Projects() {
  return (
    <section id="proyectos" className="relative py-28 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-blue-300/80">
            03 — Proyectos
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold">
            Trabajos <span className="text-gradient">destacados</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Project.map((project) => (
            <article key={project.title} className="group relative">
              <div className="absolute -inset-0.5 bg-linear-to-r from-blue-500/30 via-cyan-500/30 to-purple-500/30 rounded-2xl blur opacity-0 group-hover:opacity-60 transition duration-500" />

              <div className="relative glass rounded-2xl p-6 md:p-8 h-full flex flex-col">
                <h3 className="text-xl font-bold text-white group-hover:text-gradient transition-colors">
                  {project.title}
                </h3>
                <p className="mt-3 text-neutral-400 leading-relaxed text-sm flex-1">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-md bg-blue-500/10 border border-blue-400/20 text-blue-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-3">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-all"
                    >
                      Ver app →
                    </a>
                  )}
                  {project.repository && (
                    <a
                      href={project.repository}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-300 hover:text-white px-4 py-2 rounded-lg border border-white/10 hover:border-white/30 transition-all"
                    >
                      Código
                    </a>
                  )}
                  {project.backendRepository && (
                    <a
                      href={project.backendRepository}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-300 hover:text-white px-4 py-2 rounded-lg border border-white/10 hover:border-white/30 transition-all"
                    >
                      Backend
                    </a>
                  )}
                  {project.video && (
                    <a
                      href={project.video}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-300 hover:text-white px-4 py-2 rounded-lg border border-white/10 hover:border-white/30 transition-all"
                    >
                      Video
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}