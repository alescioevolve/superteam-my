"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { SITE } from "@/lib/constants";
import { BatikPattern } from "./BatikPattern";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <BatikPattern />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent-primary/10 rounded-full blur-[128px]" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent-secondary/10 rounded-full blur-[128px]" />

      {/* Content */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Badge */}
        <motion.div variants={staggerItem} className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-primary/30 text-accent-primary text-sm font-medium bg-accent-primary/5">
            <span className="w-2 h-2 rounded-full bg-accent-primary animate-pulse" />
            Powered by Solana
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={staggerItem}
          className="text-display text-text-primary mb-6"
        >
          Building Solana&apos;s{" "}
          <span className="gradient-text">Future</span>
          <br />
          in Malaysia
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={staggerItem}
          className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          The home for builders, creators, and innovators in the Malaysian Web3
          ecosystem. Connect with talent, access opportunities, and shape the
          future of decentralized technology.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={staggerItem}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={SITE.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-bg-primary bg-accent-primary hover:bg-accent-primary/90 transition-all hover:shadow-lg hover:shadow-accent-primary/20"
          >
            Join Community
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
          <a
            href="https://superteam.fun/earn"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold glass glass-hover text-text-primary"
          >
            Explore Opportunities
          </a>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          variants={staggerItem}
          className="mt-16 flex items-center justify-center gap-8 text-text-tertiary text-sm"
        >
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-bg-primary bg-gradient-to-br from-accent-primary/30 to-accent-secondary/30"
                />
              ))}
            </div>
            <span>500+ members</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-glass-border" />
          <span className="hidden sm:inline">50+ events hosted</span>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={24} className="text-text-tertiary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
