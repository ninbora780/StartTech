import type { Roadmap } from "@/types/roadmap";

export const roadmaps: Roadmap[] = [
  {
    slug: "frontend-fundamentals",
    title: "Frontend Fundamentals",
    description:
      "Start from the building blocks of the web and work your way up to a production-ready React application.",
    level: "beginner",
    estimatedHours: 120,
    steps: [
      {
        title: "Learn the web platform",
        description:
          "Get comfortable with semantic HTML, modern CSS layout, and the JavaScript essentials that every framework relies on.",
        technologies: [],
      },
      {
        title: "Add static typing",
        description:
          "Use TypeScript to model your data and catch errors while you write code instead of after you ship it.",
        technologies: ["typescript"],
      },
      {
        title: "Build interfaces with React",
        description:
          "Break a design into components, manage state, and compose reusable UI with React.",
        technologies: ["react"],
      },
      {
        title: "Ship a full application",
        description:
          "Use Next.js for routing and rendering, then style the result with Tailwind CSS.",
        technologies: ["nextjs", "tailwind-css"],
      },
    ],
  },
  {
    slug: "fullstack-typescript",
    title: "Full-Stack TypeScript",
    description:
      "Take your TypeScript skills to the server and build complete applications with Next.js, Node.js, and PostgreSQL.",
    level: "intermediate",
    estimatedHours: 200,
    steps: [
      {
        title: "Go deeper with TypeScript",
        description:
          "Practice generics, narrowing, and shared types across the client and the server.",
        technologies: ["typescript"],
      },
      {
        title: "Build APIs with Node.js",
        description:
          "Create HTTP endpoints, validate input, and structure server code for maintainability.",
        technologies: ["nodejs"],
      },
      {
        title: "Model data in PostgreSQL",
        description:
          "Design schemas, write queries, and connect your application to a relational database.",
        technologies: ["postgresql"],
      },
      {
        title: "Build the interface with Next.js",
        description:
          "Add routes, server-rendered pages, and data fetching to turn the API into a complete application.",
        technologies: ["nextjs", "react"],
      },
      {
        title: "Deploy with Docker",
        description:
          "Package the application into a container so it runs the same way in every environment.",
        technologies: ["docker"],
      },
    ],
  },
];

export function getRoadmapBySlug(slug: string): Roadmap | undefined {
  return roadmaps.find((roadmap) => roadmap.slug === slug);
}
