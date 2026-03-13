export interface Member {
  id: string;
  name: string;
  role: string;
  bio: string | null;
  avatar_url: string | null;
  skills: string[];
  category: string;
  twitter_handle: string | null;
  github_handle: string | null;
  solana_wallet: string | null;
  region: string | null;
  is_spotlight: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface MemberBadge {
  id: string;
  member_id: string;
  badge_type: string;
  label: string;
  verified: boolean;
  metadata: Record<string, unknown>;
  awarded_at: string;
}

export interface MemberWithBadges extends Member {
  badges: MemberBadge[];
}
