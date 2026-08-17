export interface Skill {
  name: string;
  category:
    | "Frontend"
    | "Backend"
    | "Data & Infrastructure"
    | "Tools & Services";
}
export const skills: Skill[] = [
  // Frontend
  { name: "Next.js", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "TanStack Query", category: "Frontend" },
  { name: "Zustand", category: "Frontend" },
  { name: "Framer Motion", category: "Frontend" },
  { name: "React Hook Form", category: "Frontend" },

  // Backend
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "REST APIs", category: "Backend" },
  { name: "GraphQL", category: "Backend" },
  { name: "JWT Authentication", category: "Backend" },
  { name: "Background Job Processing (Bull, Agenda)", category: "Backend" },

  // Data & Infrastructure
  { name: "MongoDB", category: "Data & Infrastructure" },
  { name: "Redis", category: "Data & Infrastructure" },
  { name: "PostgreSQL", category: "Data & Infrastructure" },
  { name: "Docker", category: "Data & Infrastructure" },

  // Tools & Services
  { name: "Git", category: "Tools & Services" },
  { name: "Cloudinary", category: "Tools & Services" },
  { name: "Railway", category: "Tools & Services" },
];
