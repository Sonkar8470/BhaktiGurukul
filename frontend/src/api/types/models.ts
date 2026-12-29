/** Matches Nest + TypeORM snake_case serialized JSON */

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

export type ContentStatus = "draft" | "published" | "archived";

export interface BlogPostDto {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: Record<string, unknown>;
  cover_image_url: string | null;
  category: string;
  tags: string[];
  author_name: string;
  status: ContentStatus;
  published_at: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  view_count?: number;
  created_at: string;
  updated_at: string;
}

export interface CourseDto {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  duration: string;
  price_inr: string;
  cover_image_url: string | null;
  is_featured: boolean;
  status: ContentStatus;
  student_count: number;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export type EventStatus = "draft" | "published" | "cancelled" | "completed";

export interface EventDto {
  id: string;
  slug: string;
  title: string;
  description: string;
  event_type: string;
  start_date: string;
  end_date: string | null;
  location: string | null;
  cover_image_url: string | null;
  capacity: number | null;
  registration_link: string | null;
  status: EventStatus;
  created_at: string;
  updated_at: string;
}

export type TeachingType = "video" | "lecture" | "book" | "meditation";

export interface TeachingDto {
  id: string;
  slug: string;
  title: string;
  type: TeachingType;
  description: string | null;
  thumbnail_url: string | null;
  resource_url: string | null;
  duration_minutes: number | null;
  is_featured: boolean;
  status: ContentStatus;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface DashboardSummary {
  blogs: { total: number; published: number };
  courses: { total: number; published: number };
  events: { total: number; published: number };
  teachings: { total: number; published: number };
  products: { total: number; published: number };
  enrolments: { pending: number };
  orders: { pending: number };
  contact: { unread: number };
  media: { total: number };
}

export interface ActivityLogDto {
  id: string;
  admin_user_id: string | null;
  action: string;
  resource_type: string;
  resource_id: string | null;
  resource_title: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
  admin_user?: { email: string; name: string };
}

export type MediaFileType = "image" | "video" | "document" | "audio";

export interface MediaFileDto {
  id: string;
  filename: string;
  public_url: string;
  mime_type: string;
  file_type: MediaFileType;
  size_bytes: string;
  alt_text: string | null;
  created_at: string;
}

export interface SiteSettingDto {
  key: string;
  value: Record<string, unknown>;
  description: string | null;
  is_public: boolean;
  updated_at: string;
}

export interface ContactSubmissionDto {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  is_read: boolean;
  /** Only in admin responses. */
  admin_notes?: string | null;
  created_at: string;
}

export type EnrolmentStatusApi = "pending" | "confirmed" | "rejected" | "waitlisted";

export interface EnrolmentRequestDto {
  id: string;
  course_id: string;
  name: string;
  email: string;
  phone: string | null;
  status: EnrolmentStatusApi;
  /** Only in admin responses. */
  admin_notes?: string | null;
  created_at: string;
  course?: CourseDto;
}

export interface ProductDto {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  price_inr: string;
  /** Price before a discount. null = not on sale */
  old_price_inr: string | null;
  cover_image_url: string | null;
  status: ContentStatus;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export type OrderStatusApi = "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";

/** What a visitor gets back after ordering. */
export interface OrderReceiptDto {
  id: string;
  order_number: number;
  total_inr: string;
  status: OrderStatusApi;
  created_at: string;
}

export interface OrderDto extends OrderReceiptDto {
  name: string;
  email: string;
  phone: string;
  address: string;
  admin_notes: string | null;
  items: { id: string; product_id: string | null; title: string; price_inr: string; quantity: number }[];
}
