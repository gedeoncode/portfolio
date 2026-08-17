"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "@/lib";
import { APP_NAME } from "@/constants";
import Image from "next/image";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-(--header-height) max-w-7xl items-center justify-between px-(--page-padding)">
        {/* Logo */}
        <Link
          href="#home"
          onClick={closeMenu}
          className="group flex items-center gap-2"
          aria-label="Go to homepage"
        >
          <Image
            src="/logo/logo.png"
            alt={`${APP_NAME} logo`}
            width={32}
            height={32}
            priority
            className="h-10 w-10 rounded-md object-contain"
          />

          <span className="hidden text-sm font-semibold tracking-tight text-text-primary sm:block">
            {APP_NAME}
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-surface hover:text-text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link
            href="#contact"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
          >
            Let&apos;s talk
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-text-secondary transition-colors hover:text-text-primary md:hidden"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-border/60 bg-background md:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-7xl px-(--page-padding) py-4"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-lg px-4 py-3 text-sm font-medium text-text-secondary transition-colors hover:bg-surface hover:text-text-primary"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <Link
              href="#contact"
              onClick={closeMenu}
              className="mt-4 flex h-11 items-center justify-center rounded-lg bg-primary font-medium text-white transition-colors hover:bg-primary-hover"
            >
              Let&apos;s talk
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
