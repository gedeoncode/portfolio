import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SectionContainer } from "@/components/layout/section-container";
import { projects } from "./data";
import { ProjectCard } from "./components/project-card";

export function FeaturedProjects() {
  const featuredProjects = projects.filter(
    (project) => project.featured
  );

  return (
    <section
      id="projects"
      className="border-t border-border/60 py-16 sm:py-24"
    >
      <SectionContainer>
        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <p className="mb-3 font-mono text-sm font-medium text-primary">
              01 / Selected Work
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
              Engineering solutions with measurable purpose.
            </h2>

            <p className="mt-4 text-base leading-7 text-text-secondary">
              A selection of applications and digital products showcasing my
              approach to system design, full-stack development, technical
              problem-solving, and production delivery.
            </p>
          </div>

          <Link
            href="/projects"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            View all projects
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Featured projects */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}