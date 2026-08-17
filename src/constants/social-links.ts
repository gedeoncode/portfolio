import { Github, LinkedIn, Mail } from "@/lib";

export const CONTACT_EMAIL = "kakiragedeon@gmail.com";

export const socialLinks = [
  {
    label: "GitHub",
    href: "#",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: LinkedIn,
  },
  {
    label: "Email",
    href: `mailto:${CONTACT_EMAIL}`,
    icon: Mail,
  },
];
