"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Edit2, Trash2, Star } from "lucide-react";
import { SAMPLE_MEMBERS } from "@/data/members";
import { SKILL_COLORS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function AdminMembersPage() {
  const [members] = useState(SAMPLE_MEMBERS);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link
              href="/admin"
              className="w-10 h-10 rounded-xl glass flex items-center justify-center text-text-secondary hover:text-text-primary"
            >
              <ArrowLeft size={18} />
            </Link>
            <div>
              <h1 className="text-h2 text-text-primary">Members</h1>
              <p className="text-sm text-text-secondary">
                {members.length} members total
              </p>
            </div>
          </div>
          <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent-primary text-bg-primary font-medium text-sm hover:bg-accent-primary/90 transition-all">
            <Plus size={16} />
            Add Member
          </button>
        </div>

        {/* Members Table */}
        <div className="glass rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-glass-border">
                  <th className="text-left text-xs text-text-tertiary uppercase tracking-wider px-6 py-4">
                    Member
                  </th>
                  <th className="text-left text-xs text-text-tertiary uppercase tracking-wider px-6 py-4">
                    Category
                  </th>
                  <th className="text-left text-xs text-text-tertiary uppercase tracking-wider px-6 py-4">
                    Skills
                  </th>
                  <th className="text-left text-xs text-text-tertiary uppercase tracking-wider px-6 py-4">
                    Region
                  </th>
                  <th className="text-right text-xs text-text-tertiary uppercase tracking-wider px-6 py-4">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {members.map((member) => (
                  <tr
                    key={member.id}
                    className="border-b border-glass-border last:border-0 hover:bg-glass-hover transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 shrink-0 rounded-full bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center text-white text-sm font-bold">
                          {member.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div>
                          <p className="font-medium text-text-primary text-sm flex items-center gap-1.5">
                            {member.name}
                            {member.is_spotlight && (
                              <Star size={12} className="text-accent-gold fill-accent-gold" />
                            )}
                          </p>
                          <p className="text-xs text-text-secondary">{member.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-text-secondary">{member.category}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {member.skills.slice(0, 2).map((skill) => (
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
                        {member.skills.length > 2 && (
                          <span className="text-xs text-text-tertiary">
                            +{member.skills.length - 2}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-text-secondary capitalize">
                        {member.region || "—"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          className="w-8 h-8 rounded-lg glass flex items-center justify-center text-text-tertiary hover:text-accent-primary transition-colors"
                          aria-label="Edit"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          className="w-8 h-8 rounded-lg glass flex items-center justify-center text-text-tertiary hover:text-accent-red transition-colors"
                          aria-label="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
