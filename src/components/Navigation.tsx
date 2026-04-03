"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, RESTAURANT } from "@/lib/constants";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-600 ${
        isScrolled
          ? "bg-brand-black/95 backdrop-blur-md py-3 shadow-lg shadow-black/20"
          : "bg-transparent py-5 lg:py-6"
      }`}
      role="banner"
    >
      <nav
        className="section-padding flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Logo / Brand Name */}
        <a
          href="#"
          className="relative z-50 font-display text-xl md:text-2xl tracking-wide text-brand-cream hover:text-brand-gold transition-colors duration-400"
          aria-label={`${RESTAURANT.name} - Volver al inicio`}
        >
          Bagels{" "}
          <span className="text-brand-gold font-light">&amp;</span> Sushi
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-10" role="list">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative text-sm font-body tracking-widest uppercase text-brand-cream/70 hover:text-brand-gold transition-colors duration-400 group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-gold group-hover:w-full transition-all duration-400" />
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden lg:inline-flex items-center px-6 py-2.5 border border-brand-gold/60 text-brand-gold text-xs tracking-widest uppercase hover:bg-brand-gold hover:text-brand-black transition-all duration-400"
        >
          Reservar
        </a>

        {/* Mobile Menu Toggle */}
        <button
          className="relative z-50 lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Cerrar menu" : "Abrir menu"}
          aria-expanded={isMobileMenuOpen}
        >
          <span
            className={`block w-6 h-px bg-brand-cream transition-all duration-400 ${
              isMobileMenuOpen ? "rotate-45 translate-y-[3.5px]" : ""
            }`}
          />
          <span
            className={`block w-6 h-px bg-brand-cream transition-all duration-400 ${
              isMobileMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-px bg-brand-cream transition-all duration-400 ${
              isMobileMenuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-brand-black/98 backdrop-blur-lg flex flex-col items-center justify-center lg:hidden"
          >
            <ul className="flex flex-col items-center gap-8" role="list">
              {NAV_LINKS.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 + 0.15, duration: 0.5 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-display text-3xl text-brand-cream/90 hover:text-brand-gold transition-colors duration-400"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-12 px-8 py-3 border border-brand-gold/60 text-brand-gold text-sm tracking-widest uppercase hover:bg-brand-gold hover:text-brand-black transition-all duration-400"
            >
              Reserva tu Mesa
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
