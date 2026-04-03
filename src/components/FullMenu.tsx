"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { HP_MENU, type HPMenuCategory } from "@/lib/harryPotterMenu";
import { fadeUp, viewportOnce } from "@/lib/animations";

/* ── small decorative flourish ── */
function Rule() {
  return (
    <div className="flex items-center gap-2 my-1">
      <div className="flex-1 h-px bg-ink/30" />
      <span className="text-ink/40 text-[8px]">✦</span>
      <div className="flex-1 h-px bg-ink/30" />
    </div>
  );
}

export default function FullMenu() {
  const [activeCategory, setActiveCategory] = useState<string>("entradas");
  const current = HP_MENU.find((c) => c.id === activeCategory) as HPMenuCategory;

  return (
    <section
      id="menu-completo"
      className="py-section bg-brand-black relative overflow-hidden"
      aria-labelledby="full-menu-heading"
    >
      <div className="relative section-padding max-w-5xl mx-auto">

        {/* outer label */}
        <motion.p
          className="section-label text-center mb-8"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
        >
          Menu Completo
        </motion.p>

        {/* ═══════════════════ NEWSPAPER ═══════════════════ */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Outer decorative double-border frame */}
          <div
            className="relative p-[3px]"
            style={{ background: "#1a1008" }}
          >
            <div
              className="relative p-[2px]"
              style={{ background: "#f0e4c8" }}
            >
              <div
                className="relative p-[6px]"
                style={{ background: "#1a1008" }}
              >

                {/* Parchment interior */}
                <div
                  className="relative overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(160deg,#f5ecd8 0%,#ede0c4 40%,#e8d5b0 100%)",
                  }}
                >
                  {/* Paper grain */}
                  <div
                    className="absolute inset-0 pointer-events-none opacity-[0.18] mix-blend-multiply"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E")`,
                    }}
                  />
                  {/* Inner vignette */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      boxShadow:
                        "inset 0 0 60px rgba(80,40,10,0.18), inset 0 0 20px rgba(80,40,10,0.1)",
                    }}
                  />

                  <div className="relative px-8 py-10 md:px-14 md:py-14" style={{ color: "#1a1008" }}>

                    {/* ── MASTHEAD ── */}
                    <div className="text-center mb-0">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="flex-1 border-t-2 border-b border-[#1a1008] py-px" />
                        <p
                          className="font-body text-[10px] md:text-xs tracking-[0.35em] uppercase text-[#5a3e28] whitespace-nowrap"
                        >
                          Publicación Oficial · Ministerio de Magia · Chilpancingo, Gro.
                        </p>
                        <div className="flex-1 border-t-2 border-b border-[#1a1008] py-px" />
                      </div>

                      <h2
                        id="full-menu-heading"
                        className="font-display leading-none text-[#1a1008]"
                        style={{
                          fontSize: "clamp(2.6rem, 8vw, 5.5rem)",
                          fontStyle: "italic",
                          letterSpacing: "-0.01em",
                          textShadow: "2px 2px 0 rgba(0,0,0,0.08)",
                        }}
                      >
                        El Profeta Diario
                      </h2>

                      <p
                        className="font-display text-xs md:text-sm tracking-[0.4em] uppercase text-[#5a3e28] mt-1"
                      >
                        ── Edición Gastronómica ──
                      </p>

                      {/* thin rule trio */}
                      <div className="mt-3 space-y-px">
                        <div className="h-[3px] bg-[#1a1008]" />
                        <div className="h-px bg-[#1a1008]" />
                      </div>

                      {/* dateline */}
                      <div
                        className="flex flex-wrap items-center justify-between gap-2 py-2 text-xs font-body tracking-widest uppercase text-[#5a3e28]"
                        style={{ borderBottom: "1px solid #1a1008" }}
                      >
                        <span>Chilpancingo · Guerrero</span>
                        <span className="font-display italic text-xs normal-case tracking-normal">
                          "Donde la magia sabe diferente"
                        </span>
                        <span>Precio: Magia incluida</span>
                      </div>
                    </div>

                    {/* ── SECTION TABS (newspaper folded sections) ── */}
                    <div
                      className="flex flex-wrap -mx-1 mt-0 mb-6"
                      style={{ borderBottom: "2px solid #1a1008" }}
                      role="tablist"
                      aria-label="Secciones del menú"
                    >
                      {HP_MENU.map((cat) => {
                        const isActive = activeCategory === cat.id;
                        const label = cat.hpTitle
                          .split("—")[0]
                          .trim()
                          .split(" ")
                          .slice(0, 3)
                          .join(" ");
                        return (
                          <button
                            key={cat.id}
                            id={`tab-${cat.id}`}
                            role="tab"
                            aria-selected={isActive}
                            aria-controls={`panel-${cat.id}`}
                            onClick={() => setActiveCategory(cat.id)}
                            className="mx-1 mt-2 px-4 py-2 text-[10px] md:text-xs tracking-[0.08em] transition-all duration-200"
                            style={{
                              fontFamily: "var(--font-cinzel)",
                              ...(isActive
                                ? { background: "#1a1008", color: "#f0e4c8" }
                                : { color: "#5a3e28" }),
                            }}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>

                    {/* ── CONTENT ── */}
                    <AnimatePresence mode="wait">
                      {current && (
                        <motion.div
                          key={current.id}
                          id={`panel-${current.id}`}
                          role="tabpanel"
                          aria-labelledby={`tab-${current.id}`}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          {/* Category headline */}
                          <div className="text-center mb-6">
                            <div
                              className="flex items-center gap-3"
                              style={{ borderBottom: "1px solid rgba(26,16,8,0.25)" }}
                            >
                              <div
                                className="flex-1 h-px"
                                style={{ background: "#1a1008" }}
                              />
                              <h3
                                className="font-display px-4 pb-2 text-xl md:text-3xl text-[#1a1008]"
                                style={{ fontStyle: "italic" }}
                              >
                                {current.hpTitle}
                              </h3>
                              <div
                                className="flex-1 h-px"
                                style={{ background: "#1a1008" }}
                              />
                            </div>
                            <p
                              className="font-body text-xs tracking-[0.25em] uppercase mt-1"
                              style={{ color: "#7a5c3e" }}
                            >
                              {current.items.length} artículos de esta edición
                            </p>
                          </div>

                          {/* Multi-column newspaper body */}
                          <div className="text-[#1a1008]">
                            <div className="columns-1 md:columns-2 gap-10" style={{ columnRule: "1px solid rgba(26,16,8,0.18)" }}>
                              {current.items.map((item, index) => (
                                <div
                                  key={index}
                                  className="break-inside-avoid mb-5 pb-5"
                                  style={{
                                    borderBottom:
                                      index < current.items.length - 1
                                        ? "1px solid rgba(26,16,8,0.15)"
                                        : "none",
                                  }}
                                >
                                  {/* Photo + text row */}
                                  <div className="flex gap-3">
                                    {/* Newspaper-style thumbnail */}
                                    <div
                                      className="flex-shrink-0 relative overflow-hidden"
                                      style={{
                                        width: 120,
                                        height: 90,
                                        border: "1px solid rgba(26,16,8,0.35)",
                                        boxShadow: "1px 1px 0 rgba(26,16,8,0.15)",
                                      }}
                                    >
                                      <Image
                                        src={item.image}
                                        alt={item.originalName}
                                        fill
                                        className="object-cover"
                                        sizes="120px"
                                        style={{
                                          filter:
                                            "contrast(1.05) brightness(0.95) saturate(1.1)",
                                        }}
                                      />
                                    </div>

                                    {/* Text block */}
                                    <div className="flex-1 min-w-0">
                                      {/* HP headline */}
                                      <h4
                                        className="font-display text-base md:text-lg leading-tight mb-1 text-[#1a1008]"
                                        style={{ fontStyle: "italic" }}
                                      >
                                        {item.hpName}
                                      </h4>

                                      {/* Original name + price */}
                                      <div className="flex items-baseline justify-between gap-2 mb-1">
                                        <span
                                          className="font-body text-xs tracking-[0.18em] uppercase"
                                          style={{ color: "#7a5c3e" }}
                                        >
                                          {item.originalName}
                                        </span>
                                        <span
                                          className="font-display text-sm flex-shrink-0 font-bold"
                                          style={{ color: "#1a1008" }}
                                        >
                                          {item.price}
                                        </span>
                                      </div>

                                      {/* Description */}
                                      <p
                                        className="font-body text-sm leading-relaxed"
                                        style={{ color: "#3d2b1a" }}
                                      >
                                        {item.description}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* ── NEWSPAPER FOOTER ── */}
                    <div className="mt-8 pt-4 space-y-1" style={{ borderTop: "2px solid #1a1008" }}>
                      <Rule />
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-1">
                        <p
                          className="font-body text-xs tracking-[0.18em] uppercase text-center sm:text-left"
                          style={{ color: "#7a5c3e" }}
                        >
                          El Profeta Diario no se responsabiliza de hechizos en los postres
                        </p>
                        <a
                          href="#contact"
                          className="font-body text-xs tracking-[0.18em] uppercase px-6 py-2.5 transition-all duration-300"
                          style={{
                            border: "1px solid #1a1008",
                            color: "#1a1008",
                          }}
                          onMouseEnter={(e) => {
                            (e.currentTarget as HTMLAnchorElement).style.background = "#1a1008";
                            (e.currentTarget as HTMLAnchorElement).style.color = "#f0e4c8";
                          }}
                          onMouseLeave={(e) => {
                            (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
                            (e.currentTarget as HTMLAnchorElement).style.color = "#1a1008";
                          }}
                        >
                          Reservar Mesa
                        </a>
                      </div>
                      <Rule />
                    </div>

                  </div>
                </div>
                {/* end parchment */}
              </div>
            </div>
          </div>
          {/* end outer frame */}

          {/* Drop shadow beneath newspaper */}
          <div
            className="absolute -bottom-3 left-4 right-4 h-6 pointer-events-none"
            style={{
              background: "rgba(0,0,0,0.4)",
              filter: "blur(12px)",
              zIndex: -1,
            }}
          />
        </motion.div>
        {/* end newspaper */}

      </div>
    </section>
  );
}
