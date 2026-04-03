"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { STATS } from "@/lib/constants";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

/**
 * Animated counter that counts up from 0 to the target value.
 * Handles integers, decimals, and comma-formatted numbers.
 */
function AnimatedValue({ value, inView }: { value: string; inView: boolean }) {
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;

    /* Parse the target: strip commas, detect suffix like "+" */
    const suffix = value.endsWith("+") ? "+" : "";
    const cleaned = value.replace(/[,+]/g, "");
    const target = parseFloat(cleaned);
    const hasComma = value.includes(",");
    const isDecimal = cleaned.includes(".");
    const duration = 2000;
    const fps = 60;
    const totalFrames = Math.round((duration / 1000) * fps);
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      /* Ease-out cubic for a satisfying deceleration */
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;

      let formatted: string;
      if (isDecimal) {
        formatted = current.toFixed(1);
      } else {
        const rounded = Math.round(current);
        formatted = hasComma ? rounded.toLocaleString("es-MX") : String(rounded);
      }

      setDisplay(formatted + suffix);

      if (frame >= totalFrames) {
        clearInterval(counter);
        /* Ensure we land exactly on the original value */
        setDisplay(value);
      }
    }, 1000 / fps);

    return () => clearInterval(counter);
  }, [inView, value]);

  return <>{display}</>;
}

export default function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.4 });

  return (
    <section
      className="py-20 md:py-28 bg-brand-charcoal relative overflow-hidden"
      aria-label="Cifras del restaurante"
    >
      {/* Decorative ambient glow */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(201,169,110,0.4) 0%, transparent 60%)",
        }}
      />

      {/* Gold accent lines top & bottom */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-gold/25 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-gold/25 to-transparent" />

      <motion.div
        ref={sectionRef}
        className="section-padding max-w-6xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center group"
              variants={fadeUp}
            >
              {/* Decorative top line */}
              <div className="w-8 h-px bg-brand-gold/20 mx-auto mb-6 group-hover:w-12 group-hover:bg-brand-gold/40 transition-all duration-600" />

              <span className="block font-display text-4xl md:text-5xl lg:text-6xl text-brand-gold leading-none mb-4 tabular-nums">
                <AnimatedValue value={stat.value} inView={isInView} />
              </span>

              <span className="block font-body text-[10px] md:text-xs tracking-[0.25em] uppercase text-brand-cream/45">
                {stat.label}
              </span>

              {/* Decorative bottom line */}
              <div className="w-8 h-px bg-brand-gold/10 mx-auto mt-6 group-hover:w-12 group-hover:bg-brand-gold/25 transition-all duration-600" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
