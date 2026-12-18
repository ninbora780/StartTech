import type { Technology } from "@/types/technology";

export const technologies: Technology[] = [
  {
    slug: "typescript",
    name: "TypeScript",
    description:
      "A strongly typed language that builds on JavaScript and catches mistakes before they reach production.",
    category: "language",
    website: "https://www.typescriptlang.org",
    tags: ["javascript", "types", "tooling"],
  },
  {
    slug: "react",
    name: "React",
    description:
      "A library for building user interfaces from small, composable components.",
    category: "frontend",
    website: "https://react.dev",
    tags: ["ui", "components", "javascript"],
  },
  {
    slug: "nextjs",
    name: "Next.js",
    description:
      "The React framework for building full-stack web applications with routing, rendering, and data fetching built in.",
    category: "frontend",
    website: "https://nextjs.org",
    tags: ["react", "framework", "full-stack"],
  },
  {
    slug: "tailwind-css",
    name: "Tailwind CSS",
    description:
      "A utility-first CSS framework for building custom interfaces directly in your markup.",
    category: "frontend",
    website: "https://tailwindcss.com",
    tags: ["css", "styling", "design"],
  },
  {
    slug: "nodejs",
    name: "Node.js",
    description:
      "A JavaScript runtime for building fast, scalable network applications on the server.",
    category: "backend",
    website: "https://nodejs.org",
    tags: ["javascript", "server", "runtime"],
  },
  {
    slug: "postgresql",
    name: "PostgreSQL",
    description:
      "A powerful, open-source relational database with a strong focus on correctness and extensibility.",
    category: "database",
    website: "https://www.postgresql.org",
    tags: ["sql", "relational", "data"],
  },
  {
    slug: "docker",
    name: "Docker",
    description:
      "A platform for packaging applications and their dependencies into portable containers.",
    category: "devops",
    website: "https://www.docker.com",
    tags: ["containers", "deployment", "tooling"],
  },
];

export function getTechnologyBySlug(slug: string): Technology | undefined {
  return technologies.find((technology) => technology.slug === slug);
}
