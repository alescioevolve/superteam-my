export const SITE = {
  name: "Superteam Malaysia",
  description:
    "The home for Solana builders in Malaysia. Connect, build, and grow with the Malaysian Web3 community.",
  url: "https://superteam-my.vercel.app",
  twitter: "@SuperteamMY",
  telegram: "https://t.me/SuperteamMY",
  discord: "https://discord.gg/superteammy",
  twitterUrl: "https://x.com/SuperteamMY",
  lumaUrl: "https://luma.com/mysuperteam",
  globalUrl: "https://superteam.fun",
  githubUrl: "https://github.com/SuperteamMalaysia",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Members", href: "/members" },
  { label: "Events", href: "/#events" },
  { label: "Community", href: "/#community" },
] as const;

export const SOCIAL_LINKS = [
  { label: "Twitter / X", href: SITE.twitterUrl, icon: "twitter" as const },
  { label: "Telegram", href: SITE.telegram, icon: "telegram" as const },
  { label: "Discord", href: SITE.discord, icon: "discord" as const },
] as const;

export const MEMBER_CATEGORIES = [
  "All",
  "Core Team",
  "Rust",
  "Frontend",
  "Design",
  "Content",
  "Growth",
  "Product",
  "Community",
] as const;

export type MemberCategory = (typeof MEMBER_CATEGORIES)[number];

export const SKILL_COLORS: Record<string, string> = {
  Rust: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  Frontend: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Backend: "bg-green-500/20 text-green-400 border-green-500/30",
  Design: "bg-pink-500/20 text-pink-400 border-pink-500/30",
  Content: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  Growth: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  Product: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
  Community: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  BizDev: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30",
  DevOps: "bg-red-500/20 text-red-400 border-red-500/30",
};

export const BADGE_TYPES = {
  earner: {
    label: "Superteam Earner",
    color: "from-emerald-400 to-teal-600",
    icon: "trophy",
  },
  hackathon_winner: {
    label: "Hackathon Winner",
    color: "from-yellow-400 to-amber-600",
    icon: "award",
  },
  core_contributor: {
    label: "Core Contributor",
    color: "from-purple-400 to-violet-600",
    icon: "star",
  },
  dao_voter: {
    label: "DAO Voter",
    color: "from-blue-400 to-indigo-600",
    icon: "vote",
  },
  og_member: {
    label: "OG Member",
    color: "from-orange-400 to-red-600",
    icon: "shield",
  },
} as const;

export const MALAYSIA_REGIONS = [
  { id: "kl", name: "Kuala Lumpur", type: "federal" },
  { id: "putrajaya", name: "Putrajaya", type: "federal" },
  { id: "labuan", name: "Labuan", type: "federal" },
  { id: "selangor", name: "Selangor", type: "state" },
  { id: "johor", name: "Johor", type: "state" },
  { id: "penang", name: "Penang", type: "state" },
  { id: "perak", name: "Perak", type: "state" },
  { id: "sabah", name: "Sabah", type: "state" },
  { id: "sarawak", name: "Sarawak", type: "state" },
  { id: "kedah", name: "Kedah", type: "state" },
  { id: "kelantan", name: "Kelantan", type: "state" },
  { id: "malacca", name: "Malacca", type: "state" },
  { id: "negeri_sembilan", name: "Negeri Sembilan", type: "state" },
  { id: "pahang", name: "Pahang", type: "state" },
  { id: "perlis", name: "Perlis", type: "state" },
  { id: "terengganu", name: "Terengganu", type: "state" },
] as const;
