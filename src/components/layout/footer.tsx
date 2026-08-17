import Link from "next/link";
import { ArrowUp } from "lucide-react";

import { APP_NAME } from "@/constants";
import { SectionContainer } from "@/components/layout/section-container";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <SectionContainer>
        <div className="flex flex-col gap-8 py-10 sm:flex-row sm:items-center sm:justify-between">
          {/* Brand */}
          <div>
            <Link
              href="#home"
              className="text-sm font-semibold text-text-primary transition-colors hover:text-primary"
            >
              {APP_NAME}
            </Link>

            <p className="mt-1 text-sm text-text-muted">
              Software Engineer · Full-Stack Development
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-muted transition-colors hover:text-text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Back to top */}
          <Link
            href="#home"
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-muted transition-colors hover:border-primary/40 hover:bg-surface-elevated hover:text-text-primary"
          >
            <ArrowUp
              aria-hidden="true"
              className="h-4 w-4"
            />
          </Link>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-2 border-t border-border py-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} {APP_NAME}. All rights reserved.
          </p>

          <p className="text-xs text-text-muted">
            Designed &amp; engineered with care.
          </p>
        </div>
      </SectionContainer>
    </footer>
  );
}