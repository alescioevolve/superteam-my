"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowUpRight, ExternalLink } from "lucide-react";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SAMPLE_EVENTS } from "@/data/events";
import { SITE } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { Event } from "@/types/event";

const EVENT_TYPE_COLORS: Record<string, string> = {
  meetup: "bg-blue-500/20 text-blue-400",
  workshop: "bg-green-500/20 text-green-400",
  hackathon: "bg-purple-500/20 text-purple-400",
  talk: "bg-yellow-500/20 text-yellow-400",
  conference: "bg-pink-500/20 text-pink-400",
};

function EventCard({ event }: { event: Event }) {
  const isPast = new Date(event.date) < new Date();

  return (
    <motion.div
      variants={staggerItem}
      className={cn(
        "group glass rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1",
        isPast && "opacity-70"
      )}
    >
      {/* Event Image Placeholder */}
      <div className="h-40 bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10 relative">
        <div className="absolute top-3 left-3">
          <span
            className={cn(
              "text-xs font-medium px-3 py-1 rounded-full",
              EVENT_TYPE_COLORS[event.event_type] || "bg-gray-500/20 text-gray-400"
            )}
          >
            {event.event_type.charAt(0).toUpperCase() + event.event_type.slice(1)}
          </span>
        </div>
        {event.is_featured && (
          <div className="absolute top-3 right-3">
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-accent-gold/20 text-accent-gold">
              Featured
            </span>
          </div>
        )}
        <div className="absolute bottom-3 left-3 glass rounded-lg px-3 py-2">
          <div className="text-lg font-bold text-text-primary leading-none">
            {new Date(event.date).getDate()}
          </div>
          <div className="text-xs text-text-secondary uppercase">
            {new Date(event.date).toLocaleString("en", { month: "short" })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-semibold text-text-primary mb-2 group-hover:text-accent-primary transition-colors line-clamp-2">
          {event.title}
        </h3>
        {event.description && (
          <p className="text-sm text-text-secondary mb-3 line-clamp-2">
            {event.description}
          </p>
        )}
        <div className="flex items-center gap-4 text-xs text-text-tertiary">
          <span className="flex items-center gap-1">
            <Calendar size={12} />
            {formatDate(event.date)}
          </span>
          {event.location && (
            <span className="flex items-center gap-1">
              <MapPin size={12} />
              {event.location.length > 20
                ? event.location.substring(0, 20) + "..."
                : event.location}
            </span>
          )}
        </div>
        {event.luma_url && !isPast && (
          <a
            href={event.luma_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-primary hover:underline"
          >
            RSVP on Luma <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    </motion.div>
  );
}

export function Events() {
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");

  const { upcoming, past } = useMemo(() => {
    const now = new Date();
    return {
      upcoming: SAMPLE_EVENTS.filter((e) => new Date(e.date) >= now).sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
      ),
      past: SAMPLE_EVENTS.filter((e) => new Date(e.date) < now).sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      ),
    };
  }, []);

  const events = tab === "upcoming" ? upcoming : past;

  return (
    <section id="events" className="py-20 md:py-28 bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Events"
          title="Connect, Learn, and Build Together"
          subtitle="Join our events to meet fellow builders, learn from experts, and ship projects together."
        />

        {/* Tabs */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {(["upcoming", "past"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-medium transition-all",
                tab === t
                  ? "bg-accent-primary text-bg-primary"
                  : "glass text-text-secondary hover:text-text-primary"
              )}
            >
              {t === "upcoming" ? "Upcoming" : "Past Events"}
            </button>
          ))}
        </div>

        {/* Event Grid */}
        {events.length > 0 ? (
          <motion.div
            key={tab}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-16 glass rounded-2xl">
            <Calendar size={48} className="mx-auto text-text-tertiary mb-4" />
            <p className="text-text-secondary">
              {tab === "upcoming"
                ? "No upcoming events yet. Stay tuned!"
                : "No past events to show."}
            </p>
          </div>
        )}

        {/* View All CTA */}
        <div className="text-center mt-10">
          <a
            href={SITE.lumaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-accent-primary hover:underline font-medium"
          >
            View All Events on Luma <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
