export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "project-01",
    title: "Project One",
    description:
      "A modern full-stack web application focused on performance, scalability, and a polished user experience.",
    image: "/images/projects/project-01.webp",
    technologies: ["Next.js", "TypeScript", "Node.js", "MongoDB"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: "project-02",
    title: "Project Two",
    description:
      "A responsive digital product designed with a clean interface and a scalable component architecture.",
    image: "/images/projects/project-02.webp",
    technologies: ["Next.js", "Tailwind CSS", "TypeScript"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: "project-03",
    title: "Project Three",
    description:
      "A high-performance application combining a modern frontend with a robust backend architecture.",
    image: "/images/projects/project-03.webp",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
];
