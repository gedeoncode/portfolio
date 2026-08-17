import { Code2, Layers3, Server, Wrench } from "@/lib";
import { SectionContainer } from "@/components/";
import { skills } from "./data";

const categories = [
  {
    name: "Frontend",
    icon: Code2,
    description:
      "Accessible, performant interfaces built with modern frontend architecture and component-driven development.",
  },
  {
    name: "Backend",
    icon: Server,
    description:
      "Robust APIs and backend services designed for reliability, security, maintainability, and scale.",
  },
  {
    name: "Data & Infrastructure",
    icon: Layers3,
    description:
      "Well-structured data models, persistence strategies, caching, and query optimization.",
  },
  {
    name: "Tools & Services",
    icon: Wrench,
    description:
      "Development workflows, version control, testing, deployment, and modern engineering tooling.",
  },
] as const;

export function About() {
  return (
    <section
      id="about"
      className="border-t border-border/60 py-24 sm:py-32"
    >
      <SectionContainer>
        {/* Header */}
        <div className="max-w-3xl">
          <p className="mb-3 font-mono text-sm font-medium text-primary">
            02 / Engineering Profile
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            Engineering thoughtful solutions for real-world problems.
          </h2>
        </div>

        {/* Main content */}
        <div className="mt-12 grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          {/* About copy */}
          <div className="space-y-6 text-base leading-8 text-text-secondary">
            <p>
              I&apos;m a software engineer focused on designing and building
              modern web applications that are reliable, maintainable, and
              built to evolve with the needs of the product and its users.
            </p>

            <p>
              My work spans the full development lifecycle—from designing
              intuitive interfaces and APIs to modeling data, integrating
              services, and delivering production-ready applications. I place
              strong emphasis on clean architecture, code quality, performance,
              and long-term maintainability.
            </p>

            <p>
              I approach software development with both an engineering and
              product mindset: understanding the problem first, choosing the
              right technical approach, and delivering solutions that provide
              meaningful value rather than unnecessary complexity.
            </p>

            <div className="pt-2">
              <div className="rounded-xl border border-border bg-surface p-5">
                <p className="font-mono text-sm text-text-muted">
                  Areas of focus
                </p>

                <p className="mt-2 font-medium text-text-primary">
                  Full-stack applications · SaaS platforms · API development ·
                  Scalable web systems
                </p>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="grid gap-4 sm:grid-cols-2">
            {categories.map((category) => {
              const Icon = category.icon;

              const categorySkills = skills.filter(
                (skill) => skill.category === category.name
              );

              return (
                <div
                  key={category.name}
                  className="rounded-xl border border-border bg-surface p-5 transition-colors hover:border-primary/30"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>

                    <h3 className="font-semibold text-text-primary">
                      {category.name}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-text-muted">
                    {category.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {categorySkills.map((skill) => (
                      <span
                        key={skill.name}
                        className="rounded-md border border-border-subtle bg-surface-elevated px-2.5 py-1.5 font-mono text-xs text-text-secondary"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}