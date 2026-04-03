"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { RESTAURANT } from "@/lib/constants";

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  /* Parallax: image shifts down as user scrolls past */
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, -60]);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen min-h-[750px] flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Parallax Background Image */}
      <motion.div className="absolute inset-0" style={{ y: imageY }}>
        <Image
          src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=1920&q=85"
          alt="Platon de sushi artisticamente presentado representando la cocina de fusion de Bagels and Sushi"
          fill
          className="object-cover scale-110"
          priority
          sizes="100vw"
        />
        {/* Layered overlays for cinematic depth */}
        <div className="absolute inset-0 bg-brand-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-brand-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black/40 via-transparent to-brand-black/40" />
        {/* Subtle warm vignette */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 40%, rgba(13,13,13,0.8) 100%)",
          }}
        />
      </motion.div>

      {/* Film grain texture */}
      <div className="absolute inset-0 grain-overlay z-[1]" />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center section-padding max-w-5xl mx-auto"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        {/* Decorative line */}
        <motion.div
          className="mx-auto mb-8"
          initial={{ width: 0, opacity: 0 }}
          animate={isLoaded ? { width: 64, opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="h-px bg-brand-gold" />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className="font-body text-xs md:text-sm tracking-[0.35em] uppercase text-brand-gold mb-6"
          initial={{ opacity: 0, y: 15 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Cocina de Fusion &middot; Chilpancingo
        </motion.p>

        {/* Main Title */}
        <motion.h1
          className="font-display text-display-hero text-brand-cream mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          Bagels
          <span className="text-brand-gold font-light italic"> & </span>
          Sushi
        </motion.h1>

        {/* Tagline */}
        <motion.p
          className="font-display italic text-lg md:text-xl lg:text-2xl text-brand-cream/75 max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 15 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          {RESTAURANT.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
          initial={{ opacity: 0, y: 15 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          <a href="#menu" className="btn-primary">
            Ver el Menu
          </a>
          <a href="#contact" className="btn-ghost">
            Reserva tu Mesa
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={isLoaded ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 1.5 }}
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-brand-cream/35 font-body">
          Descubre
        </span>
        <motion.div
          className="w-px h-8 bg-gradient-to-b from-brand-gold/50 to-transparent"
          animate={{ scaleY: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
