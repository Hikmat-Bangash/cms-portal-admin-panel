export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  email: string;
  imageUrl: string;
  linkedIn?: string;
  twitter?: string;
}

export type TeamMemberPayload = Omit<TeamMember, 'id'>;
