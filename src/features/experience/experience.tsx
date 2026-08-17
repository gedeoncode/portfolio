import { BriefcaseBusiness, MapPin } from "@/lib";

import { SectionContainer } from "@/components/";
import { experiences } from "./data/";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-border/60 py-16 sm:py-24"
    >
      <SectionContainer>
        {/* Header */}
        <div className="max-w-3xl">
          <p className="mb-3 font-mono text-sm font-medium text-primary">
            03 / Professional Experience
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            Engineering experience and impact.
          </h2>

          <p className="mt-4 text-base leading-7 text-text-secondary">
            A summary of my professional experience, technical
            responsibilities, and contributions across the products and
            systems I&apos;ve helped build.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mt-14">
          {/* Timeline line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[7px] top-2 w-px bg-border sm:left-[9px]"
          />

          <div className="space-y-12">
            {experiences.map((experience) => (
              <article
                key={experience.id}
                className="relative pl-10 sm:pl-12"
              >
                {/* Timeline marker */}
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-primary bg-background sm:h-5 sm:w-5"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary sm:h-2 sm:w-2" />
                </div>

                <div className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-primary/30 sm:p-7">
                  {/* Header */}
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <BriefcaseBusiness
                          aria-hidden="true"
                          className="h-4 w-4 text-primary"
                        />

                        <h3 className="text-lg font-semibold text-text-primary">
                          {experience.role}
                        </h3>
                      </div>

                      <p className="mt-1 font-medium text-primary">
                        {experience.company}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-text-muted">
                        {experience.location && (
                          <span className="flex items-center gap-1.5">
                            <MapPin
                              aria-hidden="true"
                              className="h-3.5 w-3.5"
                            />
                            {experience.location}
                          </span>
                        )}

                        {experience.employmentType && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{experience.employmentType}</span>
                          </>
                        )}
                      </div>
                    </div>

                    <span className="w-fit shrink-0 rounded-md border border-border-subtle bg-surface-elevated px-3 py-1.5 font-mono text-xs text-text-muted">
                      {experience.period}
                    </span>
                  </div>

                  {/* Role summary */}
                  <p className="mt-6 max-w-3xl text-sm leading-7 text-text-secondary">
                    {experience.description}
                  </p>

                  {/* Key contributions */}
                  <div className="mt-6">
                    <h4 className="text-sm font-semibold text-text-primary">
                      Key Contributions
                    </h4>

                    <ul className="mt-4 space-y-3">
                      {experience.achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="flex gap-3 text-sm leading-6 text-text-secondary"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                          />

                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mt-7 border-t border-border-subtle pt-5">
                    <p className="mb-3 font-mono text-xs font-medium uppercase tracking-wide text-text-muted">
                      Technologies
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-md border border-border-subtle bg-surface-elevated px-2.5 py-1 font-mono text-xs text-text-muted"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}