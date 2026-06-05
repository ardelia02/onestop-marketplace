export type DeliveryMode = 'classroom' | 'virtual' | 'hybrid' | 'self-paced';
export type FundingType = 'skillsfuture' | 'government' | 'corporate' | 'none';
export type CourseLevel = 'beginner' | 'intermediate' | 'advanced' | 'all-levels';

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  color: string;
  count: number;
}

export interface Provider {
  id: string;
  name: string;
  slug: string;
  logo: string;
  banner?: string;
  description: string;
  shortDescription: string;
  website: string;
  email: string;
  phone: string;
  address: string;
  country: string;
  specialisms: string[];
  founded?: number;
  employeeCount?: string;
  rating: number;
  reviewCount: number;
  courseCount: number;
  isVerified: boolean;
  isFeatured: boolean;
  isSkillsFutureApproved: boolean;
  categories: string[];
}

export interface Trainer {
  id: string;
  name: string;
  title: string;
  bio: string;
  avatar: string;
  linkedin?: string;
}

export interface CourseSchedule {
  id: string;
  startDate: string;
  endDate: string;
  location: string;
  availableSeats: number;
  totalSeats: number;
}

export interface Review {
  id: string;
  courseId: string;
  authorName: string;
  authorCompany?: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  helpful: number;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  providerId: string;
  provider?: Provider;
  categoryId: string;
  category?: Category;
  shortDescription: string;
  description: string;
  image: string;
  price: number;
  currency: string;
  duration: string;
  durationHours: number;
  deliveryMode: DeliveryMode;
  level: CourseLevel;
  location: string;
  country: string;
  language: string;
  certification: string;
  certificationBody?: string;
  learningOutcomes: string[];
  targetAudience: string[];
  prerequisites: string[];
  agenda: { title: string; description: string }[];
  trainers: Trainer[];
  schedules: CourseSchedule[];
  tags: string[];
  fundingTypes: FundingType[];
  skillsFutureClaimable: boolean;
  skillsFutureCredit?: number;
  registrationUrl: string;
  rating: number;
  reviewCount: number;
  reviews: Review[];
  isFeatured: boolean;
  isPopular: boolean;
  isNew: boolean;
  viewCount: number;
  clickCount: number;
  createdAt: string;
}

export interface SearchFilters {
  query?: string;
  categoryId?: string;
  deliveryMode?: DeliveryMode[];
  minPrice?: number;
  maxPrice?: number;
  minDuration?: number;
  maxDuration?: number;
  level?: CourseLevel[];
  fundingTypes?: FundingType[];
  country?: string;
  providerId?: string;
  isFeatured?: boolean;
  isNew?: boolean;
  sortBy?: 'relevance' | 'price-asc' | 'price-desc' | 'rating' | 'newest' | 'popular';
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
