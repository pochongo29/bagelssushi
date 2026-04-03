"use client";

import { motion } from "framer-motion";
import { RESTAURANT, HOURS } from "@/lib/constants";
import {
  fadeUp,
  slideLeft,
  slideRight,
  staggerContainer,
  lineReveal,
  viewportOnce,
} from "@/lib/animations";

const amenities = [
  {
    label: "WiFi gratuito disponible",
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z"
        />
      </svg>
    ),
  },
  {
    label: "Comedor interior y exterior",
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128H5.228A2.24 2.24 0 013 16.884c0-.284.07-.557.196-.8a8.962 8.962 0 013.862-4.522"
        />
      </svg>
    ),
  },
  {
    label: "Entrega via Uber Eats",
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0H21M3.375 14.25h17.25"
        />
      </svg>
    ),
  },
  {
    label: "Accesible para silla de ruedas",
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15"
        />
      </svg>
    ),
  },
];

export default function LocationHours() {
  return (
    <section
      id="visit"
      className="py-section bg-brand-charcoal relative"
      aria-labelledby="visit-heading"
    >
      <div className="section-padding max-w-7xl mx-auto">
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
            Visitanos
          </motion.p>
          <motion.h2
            id="visit-heading"
            className="font-display text-display-lg text-brand-cream mb-6"
            variants={fadeUp}
          >
            Encuentranos
          </motion.h2>
          <motion.p
            className="font-body text-brand-cream/55 max-w-lg mx-auto text-base"
            variants={fadeUp}
          >
            En el corazon de Chilpancingo, tu mesa te espera.
          </motion.p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Hours */}
          <motion.div
            className="lg:col-span-1"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={slideLeft}
          >
            <h3 className="font-display text-display-sm text-brand-cream mb-8">
              Horario
            </h3>
            <div className="space-y-6">
              <div>
                <span className="block font-body text-xs tracking-[0.2em] uppercase text-brand-gold mb-2">
                  {HOURS.label}
                </span>
                <span className="block font-body text-lg text-brand-cream/80">
                  {HOURS.schedule}
                </span>
                <span className="block font-body text-sm text-brand-cream/45 mt-1">
                  {HOURS.days}
                </span>
              </div>

              {/* Divider */}
              <div className="w-full h-px bg-brand-cream/8" />

              {/* Amenities */}
              <div className="space-y-3">
                {amenities.map((amenity) => (
                  <div key={amenity.label} className="flex items-start gap-3">
                    <span className="text-brand-gold mt-0.5 flex-shrink-0">
                      {amenity.icon}
                    </span>
                    <span className="font-body text-sm text-brand-cream/55">
                      {amenity.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Address + Map */}
          <motion.div
            className="lg:col-span-2"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={slideRight}
          >
            <h3 className="font-display text-display-sm text-brand-cream mb-8">
              Ubicacion
            </h3>
            <address className="not-italic font-body text-brand-cream/65 leading-relaxed mb-8">
              <span className="block text-lg text-brand-cream/85">
                {RESTAURANT.address.street}
              </span>
              <span className="block">{RESTAURANT.address.colony}</span>
              <span className="block">
                {RESTAURANT.address.city}, {RESTAURANT.address.state}{" "}
                {RESTAURANT.address.zip}
              </span>
              <span className="block">{RESTAURANT.address.country}</span>
            </address>

            {/* Map Embed */}
            <div className="relative w-full aspect-[16/9] md:aspect-[2/1] bg-brand-black overflow-hidden group">
              <iframe
                src={`https://maps.google.com/maps?q=${RESTAURANT.coordinates.lat},${RESTAURANT.coordinates.lng}&z=17&output=embed`}
                className="absolute inset-0 w-full h-full border-0 grayscale contrast-125 opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-800"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allow="fullscreen"
                title="Ubicacion de Bagels and Sushi en Google Maps"
              />
              {/* Map overlay border */}
              <div className="absolute inset-0 border border-brand-cream/8 pointer-events-none" />
            </div>

            <div className="flex flex-wrap items-center gap-6 mt-6">
              <a
                href={RESTAURANT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-body text-sm text-brand-gold hover:text-brand-gold-light transition-colors duration-400 group"
              >
                Como llegar
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                  />
                </svg>
              </a>
              <span className="text-brand-cream/15">|</span>
              <a
                href={RESTAURANT.social.ubereats}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-body text-sm text-brand-cream/50 hover:text-brand-gold transition-colors duration-400 group"
              >
                Pedir por Uber Eats
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                  />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
