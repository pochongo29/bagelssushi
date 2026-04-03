"use client";

import { motion } from "framer-motion";
import { RESTAURANT, NAV_LINKS, HOURS } from "@/lib/constants";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-brand-black border-t border-brand-cream/5 relative"
      role="contentinfo"
    >
      {/* Top gold accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-gold/15 to-transparent" />

      <motion.div
        className="section-padding max-w-7xl mx-auto py-16 lg:py-20"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <motion.div className="lg:col-span-1" variants={fadeUp}>
            <a
              href="/"
              className="font-display text-2xl text-brand-cream hover:text-brand-gold transition-colors duration-400"
            >
              Bagels <span className="text-brand-gold font-light">&amp;</span>{" "}
              Sushi
            </a>
            <p className="font-body text-sm text-brand-cream/35 mt-4 leading-relaxed max-w-xs">
              {RESTAURANT.tagline}
            </p>
            {/* Social icons */}
            <div className="flex gap-3 mt-6">
              <a
                href={RESTAURANT.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center border border-brand-cream/10 text-brand-cream/40 hover:border-brand-gold/40 hover:text-brand-gold transition-all duration-400"
                aria-label="Facebook"
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href={RESTAURANT.social.ubereats}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center border border-brand-cream/10 text-brand-cream/40 hover:border-brand-gold/40 hover:text-brand-gold transition-all duration-400"
                aria-label="Uber Eats"
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 17.08c-.665.677-1.6 1.012-2.81 1.012-1.21 0-2.146-.335-2.81-1.012-.665-.677-.997-1.6-.997-2.775V8.4h1.752v5.905c0 .7.166 1.235.498 1.605.332.37.796.554 1.392.554.596 0 1.06-.184 1.392-.554.332-.37.498-.905.498-1.605V8.4h1.752v5.905c0 1.175-.222 2.098-.667 2.775zM8.4 17.892H6.648V8.4H8.4v9.492z" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Navigation Column */}
          <motion.div variants={fadeUp}>
            <h3 className="font-body text-[10px] tracking-[0.25em] uppercase text-brand-gold mb-6">
              Explorar
            </h3>
            <ul className="space-y-3" role="list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-brand-cream/40 hover:text-brand-gold transition-colors duration-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Column */}
          <motion.div variants={fadeUp}>
            <h3 className="font-body text-[10px] tracking-[0.25em] uppercase text-brand-gold mb-6">
              Contacto
            </h3>
            <ul
              className="space-y-3 font-body text-sm text-brand-cream/40"
              role="list"
            >
              <li>
                <a
                  href={`tel:${RESTAURANT.phone}`}
                  className="hover:text-brand-gold transition-colors duration-400"
                >
                  {RESTAURANT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${RESTAURANT.email}`}
                  className="hover:text-brand-gold transition-colors duration-400"
                >
                  {RESTAURANT.email}
                </a>
              </li>
              <li className="leading-relaxed">
                {RESTAURANT.address.street}
                <br />
                {RESTAURANT.address.city}, {RESTAURANT.address.state}
              </li>
            </ul>
          </motion.div>

          {/* Hours Column */}
          <motion.div variants={fadeUp}>
            <h3 className="font-body text-[10px] tracking-[0.25em] uppercase text-brand-gold mb-6">
              Horario
            </h3>
            <p className="font-body text-sm text-brand-cream/40">
              {HOURS.days}
            </p>
            <p className="font-body text-sm text-brand-cream/60 mt-1">
              {HOURS.schedule}
            </p>
            <div className="mt-6">
              <a
                href={`https://wa.me/${RESTAURANT.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-brand-gold hover:text-brand-gold-light transition-colors duration-400"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Reserva por WhatsApp
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-brand-cream/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-brand-cream/25">
            &copy; {currentYear} {RESTAURANT.name}. Todos los derechos
            reservados.
          </p>
          <p className="font-display italic text-xs text-brand-cream/15">
            Donde Oriente encuentra Occidente, un roll a la vez.
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
