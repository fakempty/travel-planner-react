export type DestinationCategory = 'sea' | 'mountains' | 'city' | 'nature';

export type BudgetTier = 'budget' | 'comfort' | 'premium';

export interface Destination {
  id: string;
  title: string;
  country: string;
  region: string;
  category: DestinationCategory;
  budgetTier: BudgetTier;
  recommendedDays: number;
  estimatedCostUsd: number;
  latitude: number;
  longitude: number;
  summary: string;
  highlights: string[];
}

export interface DestinationWeather {
  destinationId: string;
  temperatureC: number;
  windSpeedKmh: number;
  weatherCode: number;
  conditionLabel: string;
  updatedAt: string;
}

export interface DestinationFilters {
  query?: string;
  category?: DestinationCategory | 'all';
  budgetTier?: BudgetTier | 'all';
  sortBy?: 'recommended' | 'price-asc' | 'price-desc' | 'days-asc';
  page?: number;
  pageSize?: number;
}

export interface PaginatedDestinations {
  items: Destination[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
