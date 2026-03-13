export interface Partner {
  id: string;
  name: string;
  logo_url: string;
  website_url: string | null;
  category: "partner" | "sponsor" | "ecosystem";
  display_order: number;
  is_active: boolean;
  created_at: string;
}

export interface Testimonial {
  id: string;
  author_name: string;
  author_handle: string | null;
  author_avatar: string | null;
  content: string;
  tweet_url: string | null;
  is_featured: boolean;
  display_order: number;
  created_at: string;
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix: string | null;
  icon: string | null;
  display_order: number;
}
