export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  icon: string;
  features: string[];
  active: boolean;
}

export type ServiceItemPayload = Omit<ServiceItem, 'id'>;
