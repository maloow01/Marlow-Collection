
export type SneakerCondition = 'new' | 'used' | 'refurbished';

export interface Sneaker {
  id: string;
  name: string;
  brand: string;
  model: string;
  size: string | number;
  price: number;
  condition: SneakerCondition;
  imageUrl: string;
  description?: string;
  dataAiHint?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  author: string;
  snippet: string;
  content: string; 
  imageUrl?: string; 
  dataAiHint?: string;
}

export interface ReleaseCalendarEvent {
  id: string;
  name: string;
  brand: string;
  model?: string;
  releaseDate: string;
  releaseDateActual: Date; // For sorting
  estimatedPrice?: number;
  imageUrl: string;
  description?: string;
  dataAiHint?: string;
  source?: string; // e.g., "SNKRS App", "Confirmed", "Retailer Raffle"
}

export interface CuratedCollection {
  id: string;
  name: string;
  description: string;
  sneakers: Pick<Sneaker, 'id' | 'name' | 'brand' | 'imageUrl' | 'dataAiHint'>[]; // Store partial sneaker info
  bannerImageUrl?: string;
  dataAiHintBanner?: string;
}

export interface LiveEvent {
  id: string;
  sellerName: string;
  sellerAvatarUrl: string;
  dataAiHintAvatar?: string;
  title: string;
  description: string;
  startTime: Date;
  status: 'live' | 'upcoming' | 'ended';
  featuredImageUrl: string;
  dataAiHintFeatured?: string;
  viewerCount?: number;
}
