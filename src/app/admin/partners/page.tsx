"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Edit2, Trash2, ExternalLink } from "lucide-react";
import { SAMPLE_PARTNERS } from "@/data/partners";

export default function AdminPartnersPage() {
  const [partners] = useState(SAMPLE_PARTNERS);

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
              <h1 className="text-h2 text-text-primary">Partners</h1>
              <p className="text-sm text-text-secondary">
                {partners.length} partners total
              </p>
            </div>
          </div>
          <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent-primary text-bg-primary font-medium text-sm hover:bg-accent-primary/90 transition-all">
            <Plus size={16} />
            Add Partner
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {partners.map((partner) => (
            <div key={partner.id} className="glass rounded-2xl p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-glass-hover to-glass-bg flex items-center justify-center">
                  <span className="text-lg font-bold text-text-tertiary">
                    {partner.name.substring(0, 2)}
                  </span>
                </div>
                <div className="flex gap-1">
                  <button className="w-7 h-7 rounded-lg glass flex items-center justify-center text-text-tertiary hover:text-accent-primary transition-colors" aria-label="Edit">
                    <Edit2 size={12} />
                  </button>
                  <button className="w-7 h-7 rounded-lg glass flex items-center justify-center text-text-tertiary hover:text-accent-red transition-colors" aria-label="Delete">
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
              <h3 className="font-medium text-text-primary text-sm">{partner.name}</h3>
              <span className="text-xs text-text-tertiary capitalize">{partner.category}</span>
              {partner.website_url && (
                <a
                  href={partner.website_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs text-accent-primary hover:underline"
                >
                  Visit <ExternalLink size={10} />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
