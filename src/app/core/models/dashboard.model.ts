import { ContactMessage } from './message.model';

export interface DashboardStats {
  totalBlogs: number;
  totalProjects: number;
  totalServices: number;
  totalTeamMembers: number;
  totalMessages: number;
  unreadMessages: number;
  recentMessages: ContactMessage[];
}
