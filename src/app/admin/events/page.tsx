"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Edit2, Trash2, Calendar } from "lucide-react";
import { SAMPLE_EVENTS } from "@/data/events";
import { formatDate } from "@/lib/utils";

export default function AdminEventsPage() {
  const [events] = useState(SAMPLE_EVENTS);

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
              <h1 className="text-h2 text-text-primary">Events</h1>
              <p className="text-sm text-text-secondary">
                {events.length} events total
              </p>
            </div>
          </div>
          <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent-primary text-bg-primary font-medium text-sm hover:bg-accent-primary/90 transition-all">
            <Plus size={16} />
            Add Event
          </button>
        </div>

        <div className="glass rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-glass-border">
                  <th className="text-left text-xs text-text-tertiary uppercase tracking-wider px-6 py-4">Event</th>
                  <th className="text-left text-xs text-text-tertiary uppercase tracking-wider px-6 py-4">Date</th>
                  <th className="text-left text-xs text-text-tertiary uppercase tracking-wider px-6 py-4">Location</th>
                  <th className="text-left text-xs text-text-tertiary uppercase tracking-wider px-6 py-4">Type</th>
                  <th className="text-right text-xs text-text-tertiary uppercase tracking-wider px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => (
                  <tr key={event.id} className="border-b border-glass-border last:border-0 hover:bg-glass-hover transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 shrink-0 rounded-xl bg-accent-primary/10 flex items-center justify-center">
                          <Calendar size={18} className="text-accent-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-text-primary text-sm">{event.title}</p>
                          {event.is_featured && (
                            <span className="text-xs text-accent-gold">Featured</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-text-secondary">{formatDate(event.date)}</td>
                    <td className="px-6 py-4 text-sm text-text-secondary">{event.location || "—"}</td>
                    <td className="px-6 py-4">
                      <span className="text-xs px-2.5 py-1 rounded-full glass text-text-secondary capitalize">
                        {event.event_type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button className="w-8 h-8 rounded-lg glass flex items-center justify-center text-text-tertiary hover:text-accent-primary transition-colors" aria-label="Edit">
                          <Edit2 size={14} />
                        </button>
                        <button className="w-8 h-8 rounded-lg glass flex items-center justify-center text-text-tertiary hover:text-accent-red transition-colors" aria-label="Delete">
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
