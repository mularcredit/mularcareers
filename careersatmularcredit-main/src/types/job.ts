export interface Job {
  id: string;
  title: string;
  category: string;
  requirements: string[];
  experience?: string;
}

export const jobCategories = [
  "Relationship Management",
  "Credit and Risk",
  "Customer Service",
  "Operations",
  "Branch Management",
  "Regional Management",
  "IT and Systems Support",
] as const;

export type JobCategory = typeof jobCategories[number];
