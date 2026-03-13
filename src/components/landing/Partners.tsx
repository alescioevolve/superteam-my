"use client";

import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SAMPLE_PARTNERS } from "@/data/partners";

export function Partners() {
  return (
    <section className="py-20 md:py-28 bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Ecosystem"
          title="Our Partners & Ecosystem"
          subtitle="Working alongside the best projects and organizations in the Solana ecosystem."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6"
        >
          {SAMPLE_PARTNERS.map((partner) => (
            <motion.a
              key={partner.id}
              variants={staggerItem}
              href={partner.website_url || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="group glass rounded-2xl p-6 md:p-8 flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:border-accent-primary/20 hover:shadow-lg hover:shadow-accent-primary/5"
            >
              <div className="text-center">
                {/* Logo placeholder — in production these would be real SVGs */}
                <div className="w-16 h-16 mx-auto rounded-xl bg-gradient-to-br from-glass-hover to-glass-bg flex items-center justify-center mb-3 grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110">
                  <span className="text-xl font-bold text-text-tertiary group-hover:text-accent-primary transition-colors">
                    {partner.name.substring(0, 2)}
                  </span>
                </div>
                <p className="text-xs text-text-tertiary group-hover:text-text-secondary transition-colors font-medium">
                  {partner.name}
                </p>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
