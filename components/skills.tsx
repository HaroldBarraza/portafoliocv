const skillGroups = [
  {
    category: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "NestJS", "SQL", "Prisma ORM", "Swagger", "REST API"],
  },
  {
    category: "Herramientas",
    items: ["Git", "GitHub", "Scrum", "Vercel"],
  },
];

export default function Skill() {
  return (
    <section id="habilidades" className="relative py-28 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-blue-300/80">
            02 — Habilidades
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold">
            Mi <span className="text-gradient">stack</span> tecnológico
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div key={group.category} className="relative group">
              <div className="absolute -inset-0.5 bg-linear-to-br from-blue-500/20 to-purple-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />
              <div className="relative glass rounded-2xl p-6 h-full">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-400" />
                  {group.category}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="px-3 py-1.5 text-sm rounded-lg bg-white/5 border border-white/10 text-neutral-200 hover:bg-white/10 hover:border-blue-400/40 hover:text-white transition-all duration-200"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}