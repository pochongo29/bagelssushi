"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CONCEPT } from "@/lib/constants";
import {
  fadeUp,
  slideLeft,
  slideRight,
  staggerContainer,
  lineReveal,
  viewportOnce,
} from "@/lib/animations";

const pillarIcons: Record<string, React.ReactNode> = {
  globe: (
    <svg
      className="w-6 h-6"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
      />
    </svg>
  ),
  flame: (
    <svg
      className="w-6 h-6"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z"
      />
    </svg>
  ),
  heart: (
    <svg
      className="w-6 h-6"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
      />
    </svg>
  ),
};

export default function Concept() {
  return (
    <section
      id="experience"
      className="py-section bg-brand-black relative"
      aria-labelledby="concept-heading"
    >
      {/* Subtle ambient glow */}
      <div
        className="absolute top-0 left-0 w-1/2 h-1/2 opacity-[0.03] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 20% 30%, rgba(201,169,110,0.5) 0%, transparent 70%)",
        }}
      />

      {/* Upper: Narrative + Image */}
      <div className="section-padding max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Column */}
          <motion.div
            className="order-2 lg:order-1"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={slideLeft}
          >
            <motion.div
              className="w-16 h-px bg-brand-gold mb-8"
              variants={lineReveal}
            />
            <h2
              id="concept-heading"
              className="font-display text-display-lg text-brand-cream mb-8"
            >
              {CONCEPT.headline}
            </h2>
            <p className="font-body text-base md:text-lg text-brand-cream/70 leading-relaxed mb-6">
              {CONCEPT.narrative}
            </p>
            <p className="font-body text-base md:text-lg text-brand-cream/55 leading-relaxed">
              {CONCEPT.extendedNarrative}
            </p>
          </motion.div>

          {/* Image Column */}
          <motion.div
            className="order-1 lg:order-2 relative"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={slideRight}
          >
            <div className="relative aspect-[4/5] overflow-hidden group">
              <Image
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
                alt="Atmosfera intima del comedor de Bagels and Sushi con iluminacion calida"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-1000"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Warm overlay on hover */}
              <div className="absolute inset-0 bg-brand-gold/0 group-hover:bg-brand-gold/5 transition-colors duration-600" />
            </div>
            {/* Decorative border offset */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-brand-gold/15 -z-10 hidden lg:block" />
          </motion.div>
        </div>

        {/* Pillars */}
        <motion.div
          className="grid md:grid-cols-3 gap-10 md:gap-16 mt-24 lg:mt-32 pt-16 border-t border-brand-cream/8"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
        >
          {CONCEPT.pillars.map((pillar, index) => (
            <motion.article
              key={pillar.title}
              className="group"
              variants={fadeUp}
            >
              {/* Icon */}
              <div className="w-12 h-12 flex items-center justify-center border border-brand-gold/20 text-brand-gold mb-6 group-hover:border-brand-gold/50 group-hover:bg-brand-gold/5 transition-all duration-400">
                {pillarIcons[pillar.icon]}
              </div>
              <h3 className="font-display text-display-sm text-brand-cream mb-4">
                {pillar.title}
              </h3>
              <p className="font-body text-sm md:text-base text-brand-cream/55 leading-relaxed">
                {pillar.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
