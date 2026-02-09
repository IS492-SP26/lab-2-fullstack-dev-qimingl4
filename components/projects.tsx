import Image from "next/image";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "E-commerce Store",
    description:
      "A fully responsive e-commerce platform with product filtering, cart management, and a seamless checkout experience.",
    image: "/images/project-ecommerce.jpg",
    tags: ["React", "Next.js", "Stripe"],
  },
  {
    title: "Restaurant Website",
    description:
      "A modern restaurant site featuring online reservations, dynamic menus, and beautiful food photography galleries.",
    image: "/images/project-restaurant.jpg",
    tags: ["HTML/CSS", "JavaScript", "WordPress"],
  },
  {
    title: "Portfolio Blog",
    description:
      "A clean editorial blog with rich content management, dark mode support, and lightning-fast performance.",
    image: "/images/project-blog.jpg",
    tags: ["Next.js", "Tailwind", "MDX"],
  },
];

export function Projects() {
  return (
    <section id="projects" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            My Projects
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-primary" />
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
            A selection of recent work that showcases my skills in design and
            development.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={`${project.title} preview`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-lg font-bold text-foreground">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href="#"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                >
                  View Project
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
