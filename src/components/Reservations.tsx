"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { RESTAURANT } from "@/lib/constants";
import {
  fadeUp,
  staggerContainer,
  lineReveal,
  viewportOnce,
} from "@/lib/animations";

const contactMethods = [
  {
    label: "Llamanos",
    value: RESTAURANT.phoneDisplay,
    href: `tel:${RESTAURANT.phone}`,
    description: "Atencion directa",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
        />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    value: "Escribenos",
    href: `https://wa.me/${RESTAURANT.whatsapp}`,
    description: "Respuesta rapida",
    external: true,
    icon: (
      <svg
        className="w-6 h-6"
        fill="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
  {
    label: "Correo",
    value: RESTAURANT.email,
    href: `mailto:${RESTAURANT.email}`,
    description: "Eventos y grupos",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
        />
      </svg>
    ),
  },
];

export default function Reservations() {
  const [form, setForm] = useState({
    nombre: "",
    fecha: "",
    hora: "",
    personas: "2",
    mensaje: "",
  });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = `Hola! Quisiera reservar una mesa:\n\nNombre: ${form.nombre}\nFecha: ${form.fecha}\nHora: ${form.hora}\nPersonas: ${form.personas}${form.mensaje ? `\nNota: ${form.mensaje}` : ""}`;
    window.open(
      `https://wa.me/${RESTAURANT.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  }

  return (
    <section
      id="contact"
      className="py-section bg-brand-black relative overflow-hidden"
      aria-labelledby="contact-heading"
    >
      {/* Ambient background */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 25% 25%, rgba(201,169,110,0.15) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(184,92,56,0.1) 0%, transparent 50%)",
        }}
      />

      <div className="relative section-padding max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center"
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
            Contacto
          </motion.p>
          <motion.h2
            id="contact-heading"
            className="font-display text-display-lg text-brand-cream mb-6"
            variants={fadeUp}
          >
            Reserva tu Velada
          </motion.h2>
          <motion.p
            className="font-body text-brand-cream/55 max-w-lg mx-auto text-base md:text-lg mb-16"
            variants={fadeUp}
          >
            Ya sea una cena tranquila para dos o una celebracion con amigos, nos
            da gusto recibirte.
          </motion.p>
        </motion.div>

        {/* Two-column layout: Form + Contact Methods */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Reservation Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="lg:col-span-3 space-y-5"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            aria-label="Formulario de reservacion"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label
                  className="block font-body text-[10px] tracking-[0.2em] uppercase text-brand-gold mb-2"
                  htmlFor="nombre"
                >
                  Nombre
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  required
                  value={form.nombre}
                  onChange={handleChange}
                  placeholder="Tu nombre"
                  className="w-full bg-brand-charcoal/40 border border-brand-cream/10 text-brand-cream placeholder:text-brand-cream/20 font-body text-sm px-4 py-3.5 focus:outline-none focus:border-brand-gold/50 transition-colors duration-300"
                />
              </div>
              <div>
                <label
                  className="block font-body text-[10px] tracking-[0.2em] uppercase text-brand-gold mb-2"
                  htmlFor="personas"
                >
                  Personas
                </label>
                <select
                  id="personas"
                  name="personas"
                  value={form.personas}
                  onChange={handleChange}
                  className="w-full bg-brand-charcoal/40 border border-brand-cream/10 text-brand-cream font-body text-sm px-4 py-3.5 focus:outline-none focus:border-brand-gold/50 transition-colors duration-300 appearance-none"
                >
                  {["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"].map(
                    (n) => (
                      <option key={n} value={n} className="bg-brand-black">
                        {n} {n === "1" ? "persona" : "personas"}
                      </option>
                    )
                  )}
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label
                  className="block font-body text-[10px] tracking-[0.2em] uppercase text-brand-gold mb-2"
                  htmlFor="fecha"
                >
                  Fecha
                </label>
                <input
                  id="fecha"
                  name="fecha"
                  type="date"
                  required
                  value={form.fecha}
                  onChange={handleChange}
                  className="w-full bg-brand-charcoal/40 border border-brand-cream/10 text-brand-cream font-body text-sm px-4 py-3.5 focus:outline-none focus:border-brand-gold/50 transition-colors duration-300"
                />
              </div>
              <div>
                <label
                  className="block font-body text-[10px] tracking-[0.2em] uppercase text-brand-gold mb-2"
                  htmlFor="hora"
                >
                  Hora
                </label>
                <input
                  id="hora"
                  name="hora"
                  type="time"
                  required
                  min="11:00"
                  max="21:30"
                  value={form.hora}
                  onChange={handleChange}
                  className="w-full bg-brand-charcoal/40 border border-brand-cream/10 text-brand-cream font-body text-sm px-4 py-3.5 focus:outline-none focus:border-brand-gold/50 transition-colors duration-300"
                />
              </div>
            </div>

            <div>
              <label
                className="block font-body text-[10px] tracking-[0.2em] uppercase text-brand-gold mb-2"
                htmlFor="mensaje"
              >
                Nota especial{" "}
                <span className="text-brand-cream/30 normal-case tracking-normal">
                  (opcional)
                </span>
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows={3}
                value={form.mensaje}
                onChange={handleChange}
                placeholder="Alergias, ocasion especial, preferencias..."
                className="w-full bg-brand-charcoal/40 border border-brand-cream/10 text-brand-cream placeholder:text-brand-cream/20 font-body text-sm px-4 py-3.5 focus:outline-none focus:border-brand-gold/50 transition-colors duration-300 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full btn-primary flex items-center justify-center gap-3 py-4"
            >
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Confirmar por WhatsApp
            </button>
          </motion.form>

          {/* Contact Methods Sidebar */}
          <motion.div
            className="lg:col-span-2 space-y-6"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer}
          >
            {contactMethods.map((method) => (
              <motion.a
                key={method.label}
                href={method.href}
                target={method.external ? "_blank" : undefined}
                rel={method.external ? "noopener noreferrer" : undefined}
                className="group flex items-start gap-5 p-6 bg-brand-charcoal/30 border border-brand-cream/5 hover:border-brand-gold/20 hover:bg-brand-charcoal/50 transition-all duration-400"
                variants={fadeUp}
              >
                <span className="text-brand-gold flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300">
                  {method.icon}
                </span>
                <div className="min-w-0">
                  <span className="block font-body text-[10px] tracking-[0.25em] uppercase text-brand-gold mb-1">
                    {method.label}
                  </span>
                  <span className="block font-body text-sm text-brand-cream/75 group-hover:text-brand-cream transition-colors duration-400 truncate">
                    {method.value}
                  </span>
                  <span className="block font-body text-xs text-brand-cream/30 mt-1">
                    {method.description}
                  </span>
                </div>
              </motion.a>
            ))}

            {/* Social Links */}
            <motion.div
              className="flex items-center gap-4 pt-4"
              variants={fadeUp}
            >
              <span className="font-body text-[10px] tracking-[0.2em] uppercase text-brand-cream/25">
                Siguenos
              </span>
              <div className="flex-1 h-px bg-brand-cream/5" />
              <a
                href={RESTAURANT.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-brand-cream/10 text-brand-cream/40 hover:border-brand-gold hover:text-brand-gold transition-all duration-400"
                aria-label="Siguenos en Facebook"
              >
                <svg
                  className="w-4 h-4"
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
                className="w-10 h-10 flex items-center justify-center border border-brand-cream/10 text-brand-cream/40 hover:border-brand-gold hover:text-brand-gold transition-all duration-400"
                aria-label="Pide en Uber Eats"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 17.08c-.665.677-1.6 1.012-2.81 1.012-1.21 0-2.146-.335-2.81-1.012-.665-.677-.997-1.6-.997-2.775V8.4h1.752v5.905c0 .7.166 1.235.498 1.605.332.37.796.554 1.392.554.596 0 1.06-.184 1.392-.554.332-.37.498-.905.498-1.605V8.4h1.752v5.905c0 1.175-.222 2.098-.667 2.775zM8.4 17.892H6.648V8.4H8.4v9.492z" />
                </svg>
              </a>
            </motion.div>

            {/* Closing statement */}
            <motion.p
              className="font-display italic text-brand-cream/25 text-sm pt-2"
              variants={fadeUp}
            >
              Toda gran velada comienza con una reservacion.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
