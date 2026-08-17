export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  employmentType?: "Full-time" | "Part-time" | "Contract" | "Freelance";
  description: string;
  achievements: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: "experience-01",
    role: "Full-Stack Software Engineer",
    company: "Company Name",
    period: "2025 — Present",
    location: "Remote",
    employmentType: "Full-time",
    description:
      "Designing and developing full-stack web applications across the frontend, backend, and data layers, with an emphasis on maintainable architecture, performance, and reliable delivery.",
    achievements: [
      "Developed production-ready web interfaces using Next.js, React, and TypeScript with a focus on reusable components and maintainable frontend architecture.",
      "Designed and implemented RESTful APIs and backend services using Node.js and Express.js.",
      "Implemented data persistence and caching strategies using MongoDB and Redis.",
      "Collaborated across product and engineering requirements to translate business needs into practical technical solutions.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
    ],
  },
  {
    id: "experience-02",
    role: "Web Developer",
    company: "Company Name",
    period: "2024 — 2025",
    location: "Remote",
    employmentType: "Full-time",
    description:
      "Developed responsive web applications and contributed to frontend architecture, API integration, and the delivery of user-focused digital experiences.",
    achievements: [
      "Built reusable React components and responsive interfaces using modern frontend development practices.",
      "Integrated REST APIs and third-party services to support application functionality and data workflows.",
      "Contributed to frontend architecture with an emphasis on component reuse, consistency, and maintainability.",
      "Identified and addressed usability and performance issues across application interfaces.",
    ],
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "REST APIs",
    ],
  },
];