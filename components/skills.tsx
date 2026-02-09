const skillGroups = [
  {
    category: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Design Tools",
    skills: ["Figma", "Photoshop", "Illustrator"],
  },
  {
    category: "Other",
    skills: ["WordPress", "Git", "Node.js", "TypeScript"],
  },
];

const colorMap: Record<string, string> = {
  HTML: "bg-orange-100 text-orange-700 border-orange-200",
  CSS: "bg-sky-100 text-sky-700 border-sky-200",
  JavaScript: "bg-yellow-100 text-yellow-700 border-yellow-200",
  React: "bg-cyan-100 text-cyan-700 border-cyan-200",
  "Next.js": "bg-foreground/10 text-foreground border-foreground/20",
  "Tailwind CSS": "bg-teal-100 text-teal-700 border-teal-200",
  Figma: "bg-pink-100 text-pink-700 border-pink-200",
  Photoshop: "bg-blue-100 text-blue-700 border-blue-200",
  Illustrator: "bg-amber-100 text-amber-700 border-amber-200",
  WordPress: "bg-indigo-100 text-indigo-700 border-indigo-200",
  Git: "bg-red-100 text-red-700 border-red-200",
  "Node.js": "bg-green-100 text-green-700 border-green-200",
  TypeScript: "bg-blue-100 text-blue-700 border-blue-200",
};

export function Skills() {
  return (
    <section id="skills" className="bg-card py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            {"Skills & Technologies"}
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-primary" />
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
            The tools and technologies I use to bring ideas to life.
          </p>
        </div>

        <div className="mx-auto max-w-3xl space-y-10">
          {skillGroups.map((group) => (
            <div key={group.category}>
              <h3 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-all hover:scale-105 hover:shadow-md ${
                      colorMap[skill] ?? "bg-secondary text-secondary-foreground border-border"
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
