import { ArrowDown, Github, LinkedIn, Mail } from "@/lib";
import { SectionContainer } from "@/components/layout/section-container";
import { APP_NAME } from "@/constants";

export function Hero() {
  return (
    <section className="relative min-h-[calc(100svh-var(--header-height))] overflow-hidden">
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-125 w-125 -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]"
      />

      <SectionContainer className="flex min-h-[calc(100svh-var(--header-height))] items-center py-12 lg:py-16">
        <div className="grid w-full gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          {/* Content */}
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-text-secondary">
              <span className="h-2 w-2 rounded-full bg-success" />
              Open to selected opportunities
            </div>

            <h1 className="text-5xl font-bold tracking-tight text-text-primary sm:text-6xl lg:text-7xl">
              Software engineer building{" "}
              <span className="text-primary">
                scalable digital products.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-text-secondary sm:text-xl">
              I&apos;m {APP_NAME}, a full-stack software engineer focused on
              designing and building reliable, high-performance web
              applications with modern technologies, clean architecture, and
              thoughtful user experiences.
            </p>

            {/* Actions */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-6 font-medium text-white transition-colors hover:bg-primary-hover"
              >
                Explore my work
                <ArrowDown className="ml-2 h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-border bg-surface px-6 font-medium text-text-primary transition-colors hover:border-primary/50 hover:bg-surface-elevated"
              >
                Get in touch
              </a>
            </div>

            {/* Social links */}
            <div className="mt-8 flex items-center gap-3">
              <a
                href="#"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-text-secondary transition-colors hover:border-primary/50 hover:text-text-primary"
              >
                <Github className="h-5 w-5" />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-text-secondary transition-colors hover:border-primary/50 hover:text-text-primary"
              >
                <LinkedIn className="h-5 w-5" />
              </a>

              <a
                href="#"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-text-secondary transition-colors hover:border-primary/50 hover:text-text-primary"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Developer profile visual */}
          <div className="hidden lg:flex lg:justify-end">
            <div className="relative h-120 w-105">
              <div className="absolute inset-0 rounded-3xl border border-border bg-surface" />

              <div className="absolute inset-5 rounded-2xl border border-border-subtle bg-surface-elevated p-5">
                <div className="flex items-center gap-2 border-b border-border pb-4">
                  <span className="h-3 w-3 rounded-full bg-error" />
                  <span className="h-3 w-3 rounded-full bg-warning" />
                  <span className="h-3 w-3 rounded-full bg-success" />
                </div>

                <div className="my-4 space-y-3 font-mono text-sm">
                  <p className="text-text-muted">
                    <span className="text-primary">const</span>{" "}
                    engineer = {"{"}
                  </p>

                  <p className="pl-4 text-text-secondary">
                    name:{" "}
                    <span className="text-primary-soft">
                      &quot;{APP_NAME}&quot;
                    </span>
                    ,
                  </p>

                  <p className="pl-4 text-text-secondary">
                    role:{" "}
                    <span className="text-primary-soft">
                      &quot;Software Engineer&quot;
                    </span>
                    ,
                  </p>

                  <p className="pl-4 text-text-secondary">
                    specialization:{" "}
                    <span className="text-primary-soft">
                      &quot;Full-Stack Development&quot;
                    </span>
                    ,
                  </p>

                  <p className="pl-4 text-text-secondary">
                    stack: [
                  </p>

                  <p className="pl-8 text-text-muted">
                    &quot;Next.js&quot;,
                  </p>

                  <p className="pl-8 text-text-muted">
                    &quot;TypeScript&quot;,
                  </p>

                  <p className="pl-8 text-text-muted">
                    &quot;Node.js&quot;,
                  </p>

                  <p className="pl-8 text-text-muted">
                    &quot;MongoDB&quot;
                  </p>

                  <p className="pl-4 text-text-secondary">]</p>

                  <p className="text-text-muted">{"}"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}