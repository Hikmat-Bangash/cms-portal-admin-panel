import { AuthUser } from '../models/auth.model';
import { BlogPost } from '../models/blog.model';
import { ContactMessage } from '../models/message.model';
import { Project } from '../models/project.model';
import { ServiceItem } from '../models/service.model';
import { TeamMember } from '../models/team.model';

export const MOCK_CREDENTIALS = {
  email: 'admin@nexuscreative.com',
  password: 'Admin@123',
};

export const MOCK_USER: AuthUser = {
  id: 'u1',
  name: 'Hikmat Bangash',
  email: MOCK_CREDENTIALS.email,
  role: 'admin',
};

export const MOCK_BLOGS: BlogPost[] = [
  {
    id: '1',
    title: 'Why Headless CMS Is the Future of Content',
    slug: 'why-headless-cms-is-the-future',
    excerpt:
      'Discover how decoupling content from presentation gives teams unprecedented flexibility and speed.',
    content:
      '<p>The traditional monolithic CMS tied content tightly to a single frontend. Headless architecture breaks that bond, letting marketers manage content in one place while developers build experiences anywhere.</p>',
    author: 'Sarah Chen',
    category: 'Technology',
    tags: ['CMS', 'Architecture', 'Content'],
    imageUrl: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80',
    status: 'published',
    publishedAt: '2026-05-01',
  },
  {
    id: '2',
    title: 'Design Systems That Scale With Your Team',
    slug: 'design-systems-that-scale',
    excerpt:
      'Learn how a well-built design system reduces inconsistency and accelerates product development.',
    content:
      "<p>A design system is more than a component library — it's a shared language between design and engineering that ensures consistency at scale.</p>",
    author: 'Marcus Webb',
    category: 'Design',
    tags: ['Design Systems', 'UI', 'Process'],
    imageUrl: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&q=80',
    status: 'published',
    publishedAt: '2026-04-18',
  },
  {
    id: '3',
    title: 'Building Accessible Web Experiences',
    slug: 'building-accessible-web-experiences',
    excerpt:
      "Accessibility isn't optional — it's a business imperative. Here's our practical guide to WCAG compliance.",
    content:
      "<p>Over 1 billion people worldwide live with some form of disability. Building accessible websites isn't just ethical — it expands your audience and improves SEO.</p>",
    author: 'Elena Rodriguez',
    category: 'Development',
    tags: ['Accessibility', 'WCAG', 'Best Practices'],
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80',
    status: 'draft',
    publishedAt: '2026-04-02',
  },
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Nova Finance Portal',
    slug: 'nova-finance-portal',
    shortDescription: 'A modern investment dashboard for retail investors.',
    description:
      'Nova Finance needed a secure, intuitive portal for their growing client base. We designed and built a real-time portfolio management platform with advanced charting and automated reports.',
    category: 'FinTech',
    client: 'Nova Finance Group',
    imageUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
    technologies: ['Angular', 'Spring Boot', 'PostgreSQL', 'Chart.js'],
    completedAt: '2025-11-15',
    featured: true,
  },
  {
    id: '2',
    title: 'Bloom E-Commerce',
    slug: 'bloom-e-commerce',
    shortDescription: 'Premium fashion storefront with personalized shopping.',
    description:
      'Bloom approached us to reinvent their online shopping experience. We delivered a headless commerce platform with AI-powered recommendations and one-click checkout.',
    category: 'E-Commerce',
    client: 'Bloom Fashion Co.',
    imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
    technologies: ['React', 'Node.js', 'Stripe', 'Contentful'],
    completedAt: '2025-09-20',
    featured: true,
  },
  {
    id: '3',
    title: 'HealthTrack App',
    slug: 'healthtrack-app',
    shortDescription: 'Patient wellness tracking with telehealth integration.',
    description:
      'HealthTrack connects patients with care providers through a unified mobile and web experience, including appointment scheduling and secure video consultations.',
    category: 'Healthcare',
    client: 'MedSync Inc.',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
    technologies: ['Flutter', 'Firebase', 'WebRTC'],
    completedAt: '2025-07-08',
    featured: false,
  },
];

export const MOCK_SERVICES: ServiceItem[] = [
  {
    id: '1',
    title: 'Brand Strategy',
    slug: 'brand-strategy',
    shortDescription: 'Define a compelling brand identity that resonates with your audience.',
    description:
      'We craft comprehensive brand strategies that align your vision with market opportunities, from positioning to voice guidelines.',
    icon: 'workspace_premium',
    features: ['Brand Audit', 'Positioning', 'Visual Identity', 'Guidelines'],
    active: true,
  },
  {
    id: '2',
    title: 'Web Development',
    slug: 'web-development',
    shortDescription: 'Modern, performant websites and web applications built to scale.',
    description:
      'Our development team builds fast, accessible, and SEO-friendly digital experiences using the latest frameworks.',
    icon: 'code',
    features: ['Angular & React', 'CMS Integration', 'Performance', 'Accessibility'],
    active: true,
  },
  {
    id: '3',
    title: 'UI/UX Design',
    slug: 'ui-ux-design',
    shortDescription: 'User-centered design that converts visitors into customers.',
    description:
      'We design intuitive interfaces backed by research and testing, creating seamless journeys that delight users.',
    icon: 'palette',
    features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
    active: false,
  },
];

export const MOCK_TEAM: TeamMember[] = [
  {
    id: '1',
    name: 'James Okonkwo',
    role: 'CEO & Founder',
    bio: '15+ years leading digital transformation for Fortune 500 companies.',
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
    email: 'james@nexuscreative.com',
    linkedIn: 'https://linkedin.com',
  },
  {
    id: '2',
    name: 'Sarah Chen',
    role: 'Head of Strategy',
    bio: 'Brand strategist who turns complex business challenges into clear digital roadmaps.',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    email: 'sarah@nexuscreative.com',
    linkedIn: 'https://linkedin.com',
  },
  {
    id: '3',
    name: 'Marcus Webb',
    role: 'Design Director',
    bio: 'Award-winning designer with a focus on human-centered interfaces.',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    email: 'marcus@nexuscreative.com',
    twitter: 'https://twitter.com',
  },
];

export const MOCK_MESSAGES: ContactMessage[] = [
  {
    id: '1',
    name: 'Daniel Foster',
    email: 'daniel.foster@example.com',
    subject: 'Website redesign inquiry',
    message: 'Hi, we are looking to redesign our corporate website. Could we schedule a call this week?',
    createdAt: '2026-06-15T09:30:00Z',
    read: false,
  },
  {
    id: '2',
    name: 'Priya Nair',
    email: 'priya.nair@example.com',
    subject: 'Mobile app development quote',
    message: 'We need a quote for building a cross-platform mobile app for our retail business.',
    createdAt: '2026-06-14T14:05:00Z',
    read: false,
  },
  {
    id: '3',
    name: 'Tom Richardson',
    email: 'tom.r@example.com',
    subject: 'Partnership opportunity',
    message: 'Our agency would like to explore a co-marketing partnership with Nexus Creative.',
    createdAt: '2026-06-12T11:20:00Z',
    read: true,
  },
  {
    id: '4',
    name: 'Lisa Wong',
    email: 'lisa.wong@example.com',
    subject: 'Support request',
    message: 'We are experiencing an issue with the analytics dashboard you built for us last month.',
    createdAt: '2026-06-10T08:45:00Z',
    read: true,
  },
];
