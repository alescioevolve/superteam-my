"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Users, Calendar } from "lucide-react";
import { fadeInUp } from "@/lib/animations";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SAMPLE_MEMBERS } from "@/data/members";
import { SAMPLE_EVENTS } from "@/data/events";
import { MALAYSIA_REGIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

// Simplified Malaysia SVG paths for each state
const PENINSULAR_PATHS: Record<string, { d: string; cx: number; cy: number }> = {
  perlis: { d: "M180,60 L195,55 L205,65 L195,75 L180,70 Z", cx: 192, cy: 65 },
  kedah: { d: "M170,70 L210,65 L220,90 L215,120 L185,115 L170,90 Z", cx: 195, cy: 92 },
  penang: { d: "M165,95 L180,90 L182,105 L168,108 Z", cx: 173, cy: 99 },
  perak: { d: "M185,115 L225,100 L250,130 L245,175 L210,180 L185,160 Z", cx: 218, cy: 145 },
  kelantan: { d: "M250,70 L290,65 L295,100 L270,120 L245,110 Z", cx: 270, cy: 92 },
  terengganu: { d: "M270,120 L300,105 L310,145 L290,180 L260,165 Z", cx: 285, cy: 145 },
  pahang: { d: "M245,170 L290,160 L310,200 L300,240 L250,235 L235,200 Z", cx: 270, cy: 200 },
  selangor: { d: "M210,185 L240,180 L250,210 L235,225 L210,220 Z", cx: 225, cy: 205 },
  kl: { d: "M222,198 L235,195 L238,208 L225,210 Z", cx: 230, cy: 203 },
  putrajaya: { d: "M228,215 L240,212 L242,222 L230,224 Z", cx: 235, cy: 218 },
  negeri_sembilan: { d: "M215,225 L245,220 L255,250 L230,260 L215,245 Z", cx: 235, cy: 240 },
  malacca: { d: "M215,255 L240,250 L245,270 L220,275 Z", cx: 230, cy: 262 },
  johor: { d: "M230,265 L275,250 L295,280 L280,310 L240,315 L225,290 Z", cx: 260, cy: 285 },
};

const EAST_MALAYSIA_PATHS: Record<string, { d: string; cx: number; cy: number }> = {
  sabah: { d: "M520,80 L580,60 L610,85 L600,130 L560,140 L530,120 Z", cx: 565, cy: 100 },
  sarawak: { d: "M420,120 L520,100 L540,130 L530,170 L470,190 L420,170 Z", cx: 480, cy: 145 },
  labuan: { d: "M510,95 L520,92 L522,102 L512,104 Z", cx: 516, cy: 98 },
};

export function MalaysiaMap() {
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const regionData = useMemo(() => {
    const data: Record<string, { members: number; events: number }> = {};
    MALAYSIA_REGIONS.forEach((region) => {
      data[region.id] = {
        members: SAMPLE_MEMBERS.filter((m) => m.region === region.id).length,
        events: SAMPLE_EVENTS.filter((e) => e.region === region.id).length,
      };
    });
    return data;
  }, []);

  const allPaths = { ...PENINSULAR_PATHS, ...EAST_MALAYSIA_PATHS };

  const handleMouseMove = (e: React.MouseEvent, regionId: string) => {
    const rect = e.currentTarget.closest("svg")?.getBoundingClientRect();
    if (rect) {
      setTooltipPos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top - 80,
      });
    }
    setHoveredRegion(regionId);
  };

  const regionName = MALAYSIA_REGIONS.find((r) => r.id === hoveredRegion)?.name;

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Across Malaysia"
          title="Our Community Across the Nation"
          subtitle="Superteam Malaysia spans the entire country. Explore our presence across states."
        />

        {/* Desktop: Interactive SVG Map */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="hidden md:block relative"
        >
          <svg
            viewBox="140 40 500 300"
            className="w-full max-w-4xl mx-auto"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Water background */}
            <rect x="140" y="40" width="500" height="300" fill="transparent" />

            {/* Label: Peninsular */}
            <text x="230" y="50" className="fill-text-tertiary text-[8px]" textAnchor="middle">
              Peninsular Malaysia
            </text>

            {/* Label: East */}
            <text x="510" y="65" className="fill-text-tertiary text-[8px]" textAnchor="middle">
              East Malaysia
            </text>

            {/* Render all regions */}
            {Object.entries(allPaths).map(([id, { d, cx, cy }]) => {
              const data = regionData[id];
              const isActive = data && (data.members > 0 || data.events > 0);
              const isHovered = hoveredRegion === id;

              return (
                <g key={id}>
                  <path
                    d={d}
                    className={cn(
                      "transition-all duration-300 cursor-pointer stroke-1",
                      isActive
                        ? isHovered
                          ? "fill-accent-primary/30 stroke-accent-primary"
                          : "fill-accent-primary/10 stroke-accent-primary/50"
                        : isHovered
                        ? "fill-glass-hover stroke-text-tertiary"
                        : "fill-glass-bg stroke-glass-border"
                    )}
                    onMouseMove={(e) => handleMouseMove(e, id)}
                    onMouseLeave={() => setHoveredRegion(null)}
                  />
                  {/* Pulse dot for active regions */}
                  {isActive && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isHovered ? 5 : 3}
                      className={cn(
                        "fill-accent-primary transition-all duration-300",
                        !isHovered && "animate-pulse"
                      )}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Tooltip */}
          <AnimatePresence>
            {hoveredRegion && regionName && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute pointer-events-none glass rounded-xl p-4 min-w-[180px] z-10"
                style={{
                  left: tooltipPos.x,
                  top: tooltipPos.y,
                  transform: "translateX(-50%)",
                }}
              >
                <p className="font-semibold text-text-primary text-sm mb-2 flex items-center gap-2">
                  <MapPin size={14} className="text-accent-primary" />
                  {regionName}
                </p>
                <div className="space-y-1">
                  <p className="text-xs text-text-secondary flex items-center gap-2">
                    <Users size={12} />
                    {regionData[hoveredRegion]?.members || 0} members
                  </p>
                  <p className="text-xs text-text-secondary flex items-center gap-2">
                    <Calendar size={12} />
                    {regionData[hoveredRegion]?.events || 0} events
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Mobile: Region List */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="md:hidden space-y-3"
        >
          {MALAYSIA_REGIONS.filter(
            (r) =>
              regionData[r.id]?.members > 0 || regionData[r.id]?.events > 0
          ).map((region) => (
            <div
              key={region.id}
              className="glass rounded-xl p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-accent-primary animate-pulse" />
                <div>
                  <p className="font-medium text-text-primary text-sm">
                    {region.name}
                  </p>
                  <p className="text-xs text-text-tertiary capitalize">
                    {region.type} territory
                  </p>
                </div>
              </div>
              <div className="flex gap-4 text-xs text-text-secondary">
                <span className="flex items-center gap-1">
                  <Users size={12} /> {regionData[region.id]?.members || 0}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={12} /> {regionData[region.id]?.events || 0}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
