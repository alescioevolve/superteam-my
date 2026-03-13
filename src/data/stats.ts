import { Users, Calendar, Rocket, Award, Globe } from "lucide-react";

export const STATS = [
  {
    icon: Users,
    value: 500,
    suffix: "+",
    label: "Community Members",
  },
  {
    icon: Calendar,
    value: 50,
    suffix: "+",
    label: "Events Hosted",
  },
  {
    icon: Rocket,
    value: 100,
    suffix: "+",
    label: "Projects Built",
  },
  {
    icon: Award,
    value: 200,
    suffix: "+",
    label: "Bounties Completed",
  },
  {
    icon: Globe,
    value: 10,
    suffix: "K+",
    label: "Community Reach",
  },
] as const;
