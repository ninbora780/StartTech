export type TechnologyCategory =
  | "frontend"
  | "backend"
  | "database"
  | "devops"
  | "language"
  | "ai";

export interface Technology {
  slug: string;
  name: string;
  description: string;
  category: TechnologyCategory;
  website: string;
  tags: string[];
}
