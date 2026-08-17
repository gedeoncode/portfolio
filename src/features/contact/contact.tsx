import { ArrowUpRight } from "@/lib";

import { SectionContainer } from "@/components/layout/section-container";
import { CONTACT_EMAIL, socialLinks } from "@/constants/social-links";
export function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-border/60 py-16 sm:py-24"
    >
      <SectionContainer>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-surface">
          {/* Ambient background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-primary/10 blur-[120px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -left-20 h-72 w-72 rounded-full bg-primary/5 blur-[120px]"
          />

          <div className="relative grid lg:grid-cols-[1.4fr_0.6fr]">
            {/* Main CTA */}
            <div className="p-8 sm:p-12 lg:p-16">
              <p className="mb-4 font-mono text-sm font-medium text-primary">
                04 / Contact
              </p>

              <h2 className="max-w-3xl text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
                Let&apos;s build something
                <span className="text-primary"> meaningful.</span>
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-8 text-text-secondary sm:text-lg">
                I&apos;m open to conversations about software engineering,
                full-stack development, product ideas, and opportunities where
                thoughtful engineering can create meaningful impact.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 font-medium text-white transition-colors hover:bg-primary-hover"
                >
                  Start a conversation
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex h-12 items-center justify-center rounded-lg border border-border px-6 font-medium text-text-primary transition-colors hover:border-primary/40 hover:bg-surface-elevated"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>

            {/* Contact information */}
            <div className="border-t border-border bg-surface-elevated/40 p-8 sm:p-12 lg:border-l lg:border-t-0 lg:p-10">
              <div className="flex h-full flex-col justify-between gap-10">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.15em] text-text-muted">
                    Connect
                  </p>

                  <p className="mt-3 max-w-xs text-sm leading-6 text-text-secondary">
                    Find me online or reach out directly. I&apos;m always open
                    to meaningful technical conversations.
                  </p>
                </div>

                <div className="space-y-3">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    const isExternal = social.href.startsWith("http");

                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={
                          isExternal
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="group flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3 transition-colors hover:border-primary/40 hover:bg-surface-elevated"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-surface-elevated text-text-muted transition-colors group-hover:text-primary">
                            <Icon
                              aria-hidden="true"
                              className="h-4 w-4"
                            />
                          </div>

                          <span className="text-sm font-medium text-text-primary">
                            {social.label}
                          </span>
                        </div>

                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4 text-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                        />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}