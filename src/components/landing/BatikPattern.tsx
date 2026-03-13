"use client";

import { motion } from "framer-motion";

export function BatikPattern() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Batik-inspired geometric SVG pattern */}
      <motion.svg
        className="batik-pattern absolute top-0 left-0 w-full h-full"
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.04 }}
        transition={{ duration: 2 }}
      >
        {/* Malaysian batik diamond motifs */}
        <defs>
          <pattern
            id="batik-diamond"
            x="0"
            y="0"
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
          >
            {/* Central diamond */}
            <path
              d="M60 10 L110 60 L60 110 L10 60 Z"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
              className="text-accent-primary"
            />
            {/* Inner diamond */}
            <path
              d="M60 25 L95 60 L60 95 L25 60 Z"
              stroke="currentColor"
              strokeWidth="0.5"
              fill="none"
              className="text-accent-secondary"
            />
            {/* Petal motifs (bunga — flower pattern) */}
            <circle cx="60" cy="60" r="8" stroke="currentColor" strokeWidth="0.5" fill="none" className="text-accent-primary" />
            <circle cx="60" cy="60" r="15" stroke="currentColor" strokeWidth="0.3" fill="none" className="text-accent-secondary" />
            {/* Corner dots */}
            <circle cx="10" cy="10" r="2" fill="currentColor" className="text-accent-primary" opacity="0.5" />
            <circle cx="110" cy="10" r="2" fill="currentColor" className="text-accent-primary" opacity="0.5" />
            <circle cx="10" cy="110" r="2" fill="currentColor" className="text-accent-primary" opacity="0.5" />
            <circle cx="110" cy="110" r="2" fill="currentColor" className="text-accent-primary" opacity="0.5" />
            {/* Connecting lines (pucuk rebung — bamboo shoot pattern) */}
            <path
              d="M60 10 L60 0 M60 110 L60 120 M10 60 L0 60 M110 60 L120 60"
              stroke="currentColor"
              strokeWidth="0.3"
              className="text-accent-primary"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#batik-diamond)" />
      </motion.svg>

      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-transparent to-bg-primary" />
      <div className="absolute inset-0 bg-gradient-to-r from-bg-primary via-transparent to-bg-primary opacity-50" />
    </div>
  );
}
