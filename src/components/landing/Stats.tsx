"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";
import { STATS } from "@/data/stats";
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";

function StatItem({
  icon: Icon,
  value,
  suffix,
  label,
}: {
  icon: React.ComponentType<{ size: number; className?: string }>;
  value: number;
  suffix: string | null;
  label: string;
}) {
  const { count, ref } = useAnimatedCounter(value, 2000);

  return (
    <motion.div
      ref={ref}
      variants={staggerItem}
      className="text-center p-6"
    >
      <div className="w-12 h-12 rounded-xl bg-accent-primary/10 flex items-center justify-center mx-auto mb-3">
        <Icon size={22} className="text-accent-primary" />
      </div>
      <div className="text-3xl md:text-4xl font-bold text-text-primary font-[family-name:var(--font-jakarta)]">
        {count}
        {suffix}
      </div>
      <div className="text-sm text-text-secondary mt-1">{label}</div>
      <div className="w-12 h-0.5 bg-gradient-to-r from-accent-primary to-accent-secondary mx-auto mt-3 rounded-full" />
    </motion.div>
  );
}

export function Stats() {
  return (
    <section className="py-20 md:py-28 relative">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-tertiary/30 to-bg-primary" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-caption inline-block mb-4 px-4 py-1.5 rounded-full border border-accent-primary/30 text-accent-primary bg-accent-primary/5">
            Our Impact
          </span>
          <h2 className="text-h2 text-text-primary">
            Growing Malaysia&apos;s Solana Community
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-8 glass rounded-2xl p-4 md:p-8"
        >
          {STATS.map((stat) => (
            <StatItem
              key={stat.label}
              icon={stat.icon}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
