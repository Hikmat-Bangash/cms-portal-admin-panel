export type BlogStatus = 'draft' | 'published';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  tags: string[];
  imageUrl: string;
  status: BlogStatus;
  publishedAt: string;
}

export type BlogPostPayload = Omit<BlogPost, 'id'>;
