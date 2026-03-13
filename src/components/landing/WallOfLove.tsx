"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SAMPLE_TESTIMONIALS } from "@/data/partners";

export function WallOfLove() {
  return (
    <section id="community" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Wall of Love"
          title="What Builders Say About Us"
          subtitle="Real stories from the community. These builders are shaping Malaysia's Web3 future."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          {SAMPLE_TESTIMONIALS.map((testimonial, i) => (
            <motion.div
              key={testimonial.id}
              variants={staggerItem}
              className={`glass rounded-2xl p-6 break-inside-avoid ${
                i === 0 ? "border border-accent-primary/20" : ""
              }`}
            >
              <Quote size={20} className="text-accent-primary/40 mb-3" />
              <p className="text-text-secondary text-sm leading-relaxed mb-4">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-primary/30 to-accent-secondary/30 flex items-center justify-center text-sm font-bold text-text-primary">
                  {testimonial.author_name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">
                    {testimonial.author_name}
                  </p>
                  {testimonial.author_handle && (
                    <a
                      href={`https://x.com/${testimonial.author_handle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-accent-primary hover:underline"
                    >
                      @{testimonial.author_handle}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
