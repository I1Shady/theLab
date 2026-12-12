export type Category = "Bug Report" | "Optimization" | "Code Review" | "Development Log" | "Architecture";
export type Report = {
  slug: string; title: string; excerpt: string; category: Category; project: string;
  date: string; readTime: string; tags: string[]; featured?: boolean;
  problem: string; investigation: string; solution: string; lesson: string;
  before?: string; after?: string;
};
export type Project = {
  slug: string; name: string; label: string; description: string; status: string;
  stack: string[]; accent: string; overview: string; focus: string[];
};