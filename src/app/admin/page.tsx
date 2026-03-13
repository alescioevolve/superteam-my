"use client";

import Link from "next/link";
import { Users, Calendar, Building2, MessageSquare, BarChart3 } from "lucide-react";

const ADMIN_CARDS = [
  {
    title: "Members",
    description: "Manage member profiles and spotlight",
    icon: Users,
    href: "/admin/members",
    count: 12,
  },
  {
    title: "Events",
    description: "Manage events and Luma integration",
    icon: Calendar,
    href: "/admin/events",
    count: 6,
  },
  {
    title: "Partners",
    description: "Manage partner logos and links",
    icon: Building2,
    href: "/admin/partners",
    count: 8,
  },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-h1 text-text-primary mb-2">Admin Dashboard</h1>
          <p className="text-text-secondary">
            Manage your Superteam Malaysia website content.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Members", value: "12", icon: Users },
            { label: "Active Events", value: "4", icon: Calendar },
            { label: "Partners", value: "8", icon: Building2 },
            { label: "Testimonials", value: "6", icon: MessageSquare },
          ].map((stat) => (
            <div key={stat.label} className="glass rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <stat.icon size={20} className="text-accent-primary" />
                <BarChart3 size={14} className="text-text-tertiary" />
              </div>
              <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
              <p className="text-xs text-text-secondary mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Content Management Cards */}
        <h2 className="text-h3 text-text-primary mb-4">Content Management</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ADMIN_CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group glass glass-hover rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-accent-primary/10 flex items-center justify-center">
                  <card.icon size={24} className="text-accent-primary" />
                </div>
                <span className="text-sm text-text-tertiary">
                  {card.count} items
                </span>
              </div>
              <h3 className="font-semibold text-text-primary group-hover:text-accent-primary transition-colors">
                {card.title}
              </h3>
              <p className="text-sm text-text-secondary mt-1">
                {card.description}
              </p>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mt-8 glass rounded-2xl p-6">
          <h2 className="text-h3 text-text-primary mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/admin/members"
              className="px-4 py-2 rounded-full glass glass-hover text-sm text-text-secondary hover:text-text-primary"
            >
              + Add Member
            </Link>
            <Link
              href="/admin/events"
              className="px-4 py-2 rounded-full glass glass-hover text-sm text-text-secondary hover:text-text-primary"
            >
              + Add Event
            </Link>
            <Link
              href="/admin/partners"
              className="px-4 py-2 rounded-full glass glass-hover text-sm text-text-secondary hover:text-text-primary"
            >
              + Add Partner
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
