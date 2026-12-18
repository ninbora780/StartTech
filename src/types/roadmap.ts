import type { Technology } from "./technology";

export type RoadmapLevel = "beginner" | "intermediate" | "advanced";

export interface RoadmapStep {
  title: string;
  description: string;
  technologies: Technology["slug"][];
}

export interface Roadmap {
  slug: string;
  title: string;
  description: string;
  level: RoadmapLevel;
  estimatedHours: number;
  steps: RoadmapStep[];
}
