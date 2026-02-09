import { Coffee, Camera, Plane, Code2 } from "lucide-react";

const interests = [
  { icon: Coffee, label: "Coffee", color: "text-amber-600 bg-amber-50" },
  { icon: Camera, label: "Photography", color: "text-rose-600 bg-rose-50" },
  { icon: Plane, label: "Travel", color: "text-sky-600 bg-sky-50" },
  { icon: Code2, label: "Coding", color: "text-emerald-600 bg-emerald-50" },
];

export function About() {
  return (
    <section id="about" className="bg-card py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            About Me
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-primary" />
        </div>

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          {/* Bio */}
          <div className="space-y-5">
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              I&apos;m a passionate web developer and designer based in San
              Francisco with over 5 years of experience crafting digital
              experiences. I believe that great design is invisible — it simply
              works.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              My journey started with a curiosity for how things work on the
              web, and it quickly evolved into a love for building products
              that are both visually appealing and technically sound. I focus
              on creating clean, maintainable code and intuitive interfaces
              that users enjoy.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              When I&apos;m not coding, you&apos;ll find me exploring new
              coffee shops, capturing street photography, or planning my next
              travel adventure.
            </p>
          </div>

          {/* Interests */}
          <div>
            <h3 className="mb-6 font-heading text-lg font-semibold text-foreground">
              What I enjoy
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {interests.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-xl border border-border bg-background p-4 transition-all hover:shadow-md"
                >
                  <div className={`rounded-lg p-2 ${item.color}`}>
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
