export interface Event {
  id: string;
  title: string;
  description: string | null;
  date: string;
  end_date: string | null;
  location: string | null;
  luma_url: string | null;
  luma_id: string | null;
  image_url: string | null;
  event_type: "meetup" | "workshop" | "hackathon" | "talk" | "conference";
  is_featured: boolean;
  region: string | null;
  created_at: string;
}
