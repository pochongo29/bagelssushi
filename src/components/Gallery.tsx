"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { GALLERY_IMAGES } from "@/lib/constants";
import {
  fadeUp,
  scaleUp,
  staggerSlow,
  lineReveal,
  viewportOnce,
} from "@/lib/animations";

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  /* Subtle parallax shift for the section heading */
  const headingY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="py-section bg-brand-black relative overflow-hidden"
      aria-labelledby="gallery-heading"
    >
      {/* Subtle top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-cream/5 to-transparent" />

      <div className="section-padding max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16 lg:mb-24"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 },
            },
          }}
        >
          <motion.div
            className="w-16 h-px bg-brand-gold mx-auto mb-8"
            variants={lineReveal}
          />
          <motion.p className="section-label mb-4" variants={fadeUp}>
            La Experiencia
          </motion.p>
          <motion.div style={{ y: headingY }}>
            <motion.h2
              id="gallery-heading"
              className="font-display text-display-lg text-brand-cream mb-6"
              variants={fadeUp}
            >
              Un sabor en cada cuadro
            </motion.h2>
          </motion.div>
          <motion.p
            className="font-body text-brand-cream/55 max-w-lg mx-auto text-base"
            variants={fadeUp}
          >
            Desde la precision del corte hasta el calor de la mesa — momentos
            capturados en Bagels &amp; Sushi.
          </motion.p>
        </motion.div>

        {/* Asymmetric Gallery Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3 auto-rows-[160px] md:auto-rows-[220px] lg:auto-rows-[260px]"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerSlow}
        >
          {GALLERY_IMAGES.map((image, index) => (
            <motion.div
              key={index}
              className={`relative overflow-hidden group cursor-pointer ${image.span}`}
              variants={scaleUp}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-[1200ms] ease-out"
                sizes="(max-width: 768px) 50vw, 25vw"
              />

              {/* Multi-layer hover overlay */}
              <div className="absolute inset-0 bg-brand-black/0 group-hover:bg-brand-black/40 transition-all duration-600" />

              {/* Gold border reveal on hover */}
              <div className="absolute inset-3 border border-transparent group-hover:border-brand-gold/30 transition-all duration-600 pointer-events-none" />

              {/* Corner accent marks on hover */}
              <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-transparent group-hover:border-brand-gold/50 transition-all duration-500 pointer-events-none" />
              <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-transparent group-hover:border-brand-gold/50 transition-all duration-500 pointer-events-none" />

              {/* Caption overlay on hover */}
              <div className="absolute inset-0 flex items-end p-5 md:p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="transform translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="font-body text-[10px] tracking-[0.2em] uppercase text-brand-gold block mb-1">
                    Galeria
                  </span>
                  <span className="font-body text-xs text-brand-cream/90 leading-relaxed">
                    {image.alt}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
