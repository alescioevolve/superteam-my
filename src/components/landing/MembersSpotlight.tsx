"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ExternalLink, Trophy, Star, Shield, Award, Vote } from "lucide-react";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SAMPLE_MEMBERS } from "@/data/members";
import { SKILL_COLORS, BADGE_TYPES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { MemberWithBadges } from "@/types/member";

const BADGE_ICONS: Record<string, React.ComponentType<{ size: number; className?: string }>> = {
  earner: Trophy,
  hackathon_winner: Award,
  core_contributor: Star,
  dao_voter: Vote,
  og_member: Shield,
};

function MemberCard({ member }: { member: MemberWithBadges }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      variants={staggerItem}
      className="perspective-[1000px] h-[340px] w-full"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        className="relative w-full h-full transition-transform duration-600"
        style={{
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 glass rounded-2xl p-6 flex flex-col items-center justify-center text-center"
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Avatar */}
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center text-white text-2xl font-bold mb-4 ring-4 ring-accent-primary/20">
            {member.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <h3 className="font-semibold text-text-primary text-lg">
            {member.name}
          </h3>
          <p className="text-sm text-text-secondary mb-3">{member.role}</p>
          <div className="flex flex-wrap gap-1.5 justify-center">
            {member.skills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className={cn(
                  "text-xs px-2.5 py-0.5 rounded-full border",
                  SKILL_COLORS[skill] || "bg-gray-500/20 text-gray-400 border-gray-500/30"
                )}
              >
                {skill}
              </span>
            ))}
          </div>
          {/* Badges preview */}
          {member.badges.length > 0 && (
            <div className="flex gap-1.5 mt-3">
              {member.badges.map((badge) => {
                const badgeInfo = BADGE_TYPES[badge.badge_type as keyof typeof BADGE_TYPES];
                const Icon = BADGE_ICONS[badge.badge_type] || Shield;
                return badgeInfo ? (
                  <div
                    key={badge.id}
                    className={cn(
                      "badge-shimmer w-7 h-7 rounded-full flex items-center justify-center bg-gradient-to-br",
                      badgeInfo.color
                    )}
                    title={badgeInfo.label}
                  >
                    <Icon size={14} className="text-white" />
                  </div>
                ) : null;
              })}
            </div>
          )}
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 glass rounded-2xl p-6 flex flex-col"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <h3 className="font-semibold text-text-primary mb-2">
            {member.name}
          </h3>
          {member.bio && (
            <p className="text-sm text-text-secondary mb-4 line-clamp-3">
              {member.bio}
            </p>
          )}

          {/* Badges with labels */}
          {member.badges.length > 0 && (
            <div className="space-y-2 mb-4">
              <p className="text-xs text-text-tertiary uppercase tracking-wider">
                Achievements
              </p>
              {member.badges.map((badge) => {
                const badgeInfo = BADGE_TYPES[badge.badge_type as keyof typeof BADGE_TYPES];
                const Icon = BADGE_ICONS[badge.badge_type] || Shield;
                return badgeInfo ? (
                  <div
                    key={badge.id}
                    className="flex items-center gap-2"
                  >
                    <div
                      className={cn(
                        "badge-shimmer w-6 h-6 rounded-full flex items-center justify-center bg-gradient-to-br shrink-0",
                        badgeInfo.color
                      )}
                    >
                      <Icon size={12} className="text-white" />
                    </div>
                    <span className="text-xs text-text-secondary">
                      {badgeInfo.label}
                    </span>
                  </div>
                ) : null;
              })}
            </div>
          )}

          <div className="mt-auto">
            {member.twitter_handle && (
              <a
                href={`https://x.com/${member.twitter_handle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-accent-primary hover:underline"
              >
                @{member.twitter_handle} <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function MembersSpotlight() {
  const spotlightMembers = SAMPLE_MEMBERS.filter((m) => m.is_spotlight);

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Community"
          title="Meet Our Builders"
          subtitle="Talented individuals driving the Solana ecosystem forward in Malaysia. Hover to learn more."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {spotlightMembers.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </motion.div>

        <div className="text-center mt-10">
          <Link
            href="/members"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full glass glass-hover font-medium text-text-primary"
          >
            View All Members
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
