export interface Project {
  id: string;
  title: string;
  slug: string;
  client: string;
  category: string;
  shortDescription: string;
  description: string;
  imageUrl: string;
  technologies: string[];
  completedAt: string;
  featured: boolean;
}

export type ProjectPayload = Omit<Project, 'id'>;
