import {
  Code2,
  Calendar,
  Coins,
  Briefcase,
  GraduationCap,
  Globe,
} from "lucide-react";

export const PILLARS = [
  {
    icon: Code2,
    title: "Builder Support & Mentorship",
    description:
      "Connect with experienced Solana developers and get guidance on building your next Web3 project.",
  },
  {
    icon: Calendar,
    title: "Events & Hackathons",
    description:
      "Join regular meetups, workshops, and hackathons to learn, build, and network with the community.",
  },
  {
    icon: Coins,
    title: "Grants & Funding Access",
    description:
      "Get connected to grants, funding opportunities, and investors in the Solana ecosystem.",
  },
  {
    icon: Briefcase,
    title: "Jobs, Bounties & Opportunities",
    description:
      "Access high-quality Web3 jobs, bounties, and freelance opportunities through Superteam Earn.",
  },
  {
    icon: GraduationCap,
    title: "Education & Workshops",
    description:
      "Learn about Solana development, Web3 design, and ecosystem tools through hands-on workshops.",
  },
  {
    icon: Globe,
    title: "Ecosystem Connections",
    description:
      "Connect with top Solana projects, protocols, and teams building the future of decentralized technology.",
  },
] as const;
