"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ExternalLink, Trophy, Award, Star, Vote, Shield } from "lucide-react";

import { SAMPLE_MEMBERS } from "@/data/members";
import { MEMBER_CATEGORIES, SKILL_COLORS, BADGE_TYPES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { MemberWithBadges } from "@/types/member";

const BADGE_ICONS: Record<string, React.ComponentType<{ size: number; className?: string }>> = {
  earner: Trophy,
  hackathon_winner: Award,
  core_contributor: Star,
  dao_voter: Vote,
  og_member: Shield,
};

function MemberDirectoryCard({ member }: { member: MemberWithBadges }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="group glass rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-primary/20 hover:shadow-lg hover:shadow-accent-primary/5"
    >
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="w-14 h-14 shrink-0 rounded-full bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center text-white text-lg font-bold ring-2 ring-accent-primary/20">
          {member.name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-text-primary truncate">
            {member.name}
          </h3>
          <p className="text-sm text-text-secondary truncate">{member.role}</p>

          {/* Skills */}
          <div className="flex flex-wrap gap-1.5 mt-2">
            {member.skills.map((skill) => (
              <span
                key={skill}
                className={cn(
                  "text-xs px-2 py-0.5 rounded-full border",
                  SKILL_COLORS[skill] || "bg-gray-500/20 text-gray-400 border-gray-500/30"
                )}
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Badges */}
          {member.badges.length > 0 && (
            <div className="flex gap-1.5 mt-2">
              {member.badges.map((badge) => {
                const badgeInfo = BADGE_TYPES[badge.badge_type as keyof typeof BADGE_TYPES];
                const Icon = BADGE_ICONS[badge.badge_type] || Shield;
                return badgeInfo ? (
                  <div
                    key={badge.id}
                    className={cn(
                      "badge-shimmer w-6 h-6 rounded-full flex items-center justify-center bg-gradient-to-br",
                      badgeInfo.color
                    )}
                    title={badgeInfo.label}
                  >
                    <Icon size={12} className="text-white" />
                  </div>
                ) : null;
              })}
            </div>
          )}
        </div>

        {/* Twitter link */}
        {member.twitter_handle && (
          <a
            href={`https://x.com/${member.twitter_handle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 w-8 h-8 rounded-lg glass flex items-center justify-center text-text-tertiary hover:text-accent-primary transition-colors"
            aria-label={`${member.name} on Twitter`}
          >
            <ExternalLink size={14} />
          </a>
        )}
      </div>

      {member.bio && (
        <p className="mt-3 text-sm text-text-secondary line-clamp-2">
          {member.bio}
        </p>
      )}
    </motion.div>
  );
}

export default function MembersPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(() => {
    return SAMPLE_MEMBERS.filter((member) => {
      const matchesSearch =
        search === "" ||
        member.name.toLowerCase().includes(search.toLowerCase()) ||
        member.role.toLowerCase().includes(search.toLowerCase()) ||
        member.skills.some((s) =>
          s.toLowerCase().includes(search.toLowerCase())
        );

      const matchesCategory =
        activeCategory === "All" ||
        member.category === activeCategory ||
        member.skills.includes(activeCategory);

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="text-caption inline-block mb-4 px-4 py-1.5 rounded-full border border-accent-primary/30 text-accent-primary bg-accent-primary/5">
            Directory
          </span>
          <h1 className="text-h1 text-text-primary mb-3">Our Members</h1>
          <p className="text-text-secondary max-w-xl mx-auto">
            Explore the talented builders, creators, and innovators who make up
            the Superteam Malaysia community.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-md mx-auto mb-6">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-text-tertiary"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, role, or skill..."
              className="w-full pl-11 pr-4 py-3 rounded-full glass text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent-primary/50 text-sm"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {MEMBER_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                activeCategory === cat
                  ? "bg-accent-primary text-bg-primary"
                  : "glass text-text-secondary hover:text-text-primary"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Member Grid */}
        {filtered.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((member) => (
                <MemberDirectoryCard key={member.id} member={member} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-16 glass rounded-2xl">
            <Search size={48} className="mx-auto text-text-tertiary mb-4" />
            <p className="text-text-secondary">
              No members match your search. Try different keywords or filters.
            </p>
          </div>
        )}

        {/* Count */}
        <p className="text-center text-sm text-text-tertiary mt-8">
          Showing {filtered.length} of {SAMPLE_MEMBERS.length} members
        </p>
      </div>
    </div>
  );
}
