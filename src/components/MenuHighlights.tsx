"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MENU_HIGHLIGHTS } from "@/lib/constants";
import { fadeUp, staggerContainer, lineReveal, viewportOnce } from "@/lib/animations";

export default function MenuHighlights() {
  return (
    <section
      id="menu"
      className="py-section bg-brand-black relative overflow-hidden"
      aria-labelledby="menu-heading"
    >
      <div className="relative section-padding max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="mb-20 lg:mb-28"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
        >
          <div className="flex items-end justify-between gap-8">
            <div>
              <motion.div className="mb-6" variants={lineReveal}>
                <div className="w-12 h-px bg-brand-gold" />
              </motion.div>
              <motion.p className="section-label mb-3" variants={fadeUp}>
                Seleccion Curada
              </motion.p>
              <motion.h2
                id="menu-heading"
                className="font-display text-display-lg text-brand-cream"
                variants={fadeUp}
              >
                Platillos Insignia
              </motion.h2>
            </div>
            <motion.p
              className="hidden md:block font-body text-sm text-brand-cream/40 max-w-xs text-right leading-relaxed"
              variants={fadeUp}
            >
              Cada platillo cuenta una historia de dos mundos que se encuentran en un solo sabor.
            </motion.p>
          </div>
        </motion.div>

        {/* Editorial Layout */}
        <div className="space-y-0">
          {MENU_HIGHLIGHTS.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.article
                key={item.name}
                className="group relative grid md:grid-cols-2 border-t border-brand-cream/8 first:border-t-0"
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                variants={fadeUp}
              >
                {/* Image — alternates left/right */}
                <div
                  className={`relative overflow-hidden h-72 md:h-[480px] ${
                    isEven ? "md:order-1" : "md:order-2"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    className="object-cover scale-[1.04] group-hover:scale-100 transition-transform duration-[1200ms] ease-out"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Gradient overlay */}
                  <div
                    className={`absolute inset-0 ${
                      isEven
                        ? "bg-gradient-to-r from-transparent to-brand-black/30"
                        : "bg-gradient-to-l from-transparent to-brand-black/30"
                    }`}
                  />
                  {/* Category pill */}
                  <div className="absolute top-6 left-6">
                    <span className="font-body text-[9px] tracking-[0.3em] uppercase text-brand-black bg-brand-gold px-3 py-1.5">
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* Text — alternates sides */}
                <div
                  className={`relative flex flex-col justify-center px-8 py-12 md:px-16 md:py-20 bg-brand-charcoal/30 ${
                    isEven ? "md:order-2" : "md:order-1"
                  }`}
                >
                  {/* Large index number background */}
                  <span
                    className="absolute font-display text-[120px] md:text-[160px] font-bold leading-none text-brand-cream/[0.03] select-none pointer-events-none"
                    style={{ top: "50%", transform: "translateY(-50%)", right: isEven ? "auto" : "auto", left: isEven ? "1rem" : "1rem" }}
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="relative z-10">
                    <h3 className="font-display text-2xl md:text-3xl lg:text-4xl text-brand-cream mb-4 leading-tight group-hover:text-brand-gold-light transition-colors duration-500">
                      {item.name}
                    </h3>
                    <div className="w-8 h-px bg-brand-gold mb-5" />
                    <p className="font-body text-sm md:text-base text-brand-cream/50 leading-relaxed mb-8 max-w-sm">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-2xl text-brand-gold">
                        {item.price}
                      </span>
                      <span className="font-body text-[9px] tracking-[0.25em] uppercase text-brand-cream/25">
                        {String(index + 1).padStart(2, "0")} / {String(MENU_HIGHLIGHTS.length).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Full Menu CTA */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-between gap-6 mt-16 pt-12 border-t border-brand-cream/8"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
        >
          <p className="font-display italic text-brand-cream/30 text-sm">
            Mas de 50 platillos te esperan
          </p>
          <a
            href="#menu-completo"
            className="btn-outline inline-flex items-center gap-3 group"
          >
            Ver Menu Completo
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
