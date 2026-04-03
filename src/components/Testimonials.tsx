"use client";

import { motion } from "framer-motion";
import { TESTIMONIALS, RESTAURANT } from "@/lib/constants";
import {
  fadeUp,
  staggerContainer,
  lineReveal,
  viewportOnce,
} from "@/lib/animations";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`${rating} de 5 estrellas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-3.5 h-3.5 ${
            i < rating ? "text-brand-gold" : "text-brand-cream/15"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      className="py-section bg-brand-charcoal relative overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(201,169,110,0.3) 0%, transparent 70%)",
        }}
      />

      <div className="relative section-padding max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16 lg:mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
        >
          <motion.div
            className="w-16 h-px bg-brand-gold mx-auto mb-8"
            variants={lineReveal}
          />
          <motion.p className="section-label mb-4" variants={fadeUp}>
            Lo que dicen nuestros invitados
          </motion.p>
          <motion.h2
            id="testimonials-heading"
            className="font-display text-display-lg text-brand-cream mb-4"
            variants={fadeUp}
          >
            Historias de nuestra mesa
          </motion.h2>
          <motion.div
            className="flex items-center justify-center gap-3 mt-6"
            variants={fadeUp}
          >
            <StarRating rating={5} />
            <span className="font-body text-sm text-brand-cream/50">
              {RESTAURANT.rating}/5 en Google ({RESTAURANT.reviewCount.toLocaleString("es-MX")} resenas)
            </span>
          </motion.div>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          className="grid md:grid-cols-3 gap-6 lg:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
        >
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.blockquote
              key={index}
              className="group relative p-8 lg:p-10 bg-brand-black/50 border border-brand-cream/5 hover:border-brand-gold/20 transition-all duration-500"
              variants={fadeUp}
            >
              {/* Decorative corner accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-brand-gold/0 group-hover:border-brand-gold/30 transition-all duration-500" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-brand-gold/0 group-hover:border-brand-gold/30 transition-all duration-500" />

              {/* Large quote mark */}
              <span className="absolute -top-2 left-6 font-display text-8xl text-brand-gold/[0.07] leading-none group-hover:text-brand-gold/15 transition-colors duration-600 select-none pointer-events-none">
                &ldquo;
              </span>

              {/* Stars */}
              <div className="relative z-10">
                <StarRating rating={testimonial.rating} />
              </div>

              {/* Quote text */}
              <p className="font-body text-sm md:text-base text-brand-cream/60 leading-relaxed mt-6 mb-8 relative z-10 group-hover:text-brand-cream/75 transition-colors duration-400">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Author */}
              <footer className="flex items-center gap-4 relative z-10">
                {/* Monogram avatar */}
                <div className="w-10 h-10 bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-gold/15 transition-colors duration-400">
                  <span className="font-display text-xs text-brand-gold tracking-wider">
                    {testimonial.author
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </span>
                </div>
                <div>
                  <cite className="block font-body text-sm text-brand-cream/80 not-italic font-medium">
                    {testimonial.author}
                  </cite>
                  <span className="block font-body text-[10px] tracking-[0.2em] uppercase text-brand-cream/30 mt-0.5">
                    {testimonial.source}
                  </span>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
