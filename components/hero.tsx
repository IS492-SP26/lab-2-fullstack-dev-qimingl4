import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pt-28 pb-20 md:pt-36 md:pb-28">
      {/* Subtle background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 px-6 md:flex-row md:gap-16">
        {/* Text content */}
        <div className="flex-1 text-center md:text-left">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Welcome to my portfolio
          </p>
          <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
            {"Hi, I'm "}
            <span className="text-primary">Sarah Johnson</span>
          </h1>
          <p className="mt-2 font-heading text-lg font-medium text-muted-foreground md:text-xl">
            Web Developer & Designer
          </p>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
            I create beautiful, functional websites that help businesses grow.
            Combining clean code with thoughtful design to deliver exceptional
            digital experiences.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row md:items-start">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:brightness-110 hover:shadow-lg"
            >
              View My Work
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-all hover:bg-secondary"
            >
              <Mail className="h-4 w-4" />
              Get In Touch
            </a>
          </div>
        </div>

        {/* Photo */}
        <div className="relative flex-shrink-0">
          <div className="relative h-64 w-64 overflow-hidden rounded-2xl shadow-xl ring-4 ring-primary/10 md:h-80 md:w-80 lg:h-96 lg:w-96">
            <Image
              src="/images/hero-photo.jpg"
              alt="Sarah Johnson, Web Developer and Designer"
              fill
              className="object-cover"
              priority
            />
          </div>
          {/* Decorative dots */}
          <div className="absolute -bottom-4 -left-4 -z-10 h-24 w-24 rounded-xl bg-primary/10" />
          <div className="absolute -top-4 -right-4 -z-10 h-16 w-16 rounded-xl bg-accent/10" />
        </div>
      </div>
    </section>
  );
}
