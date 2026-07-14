"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { formatPrice } from "@/lib/constants";
import { PLAYER_PAGE_SECTIONS, PRICING } from "@/lib/pricing";

export function PlayerPageAddons() {
  return (
    <section
      id="sezioni"
      className="relative border-t border-white/5 bg-black py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center lg:mb-16"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Player page modulare
          </p>
          <h2 className="font-display text-4xl font-black uppercase tracking-tighter text-white sm:text-5xl lg:text-6xl">
            Parti dal base.
            <br />
            <span className="text-white/30">Aggiungi ciò che serve.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/50">
            Il prezzo base include solo la card e la player page con
            presentazione. Ogni sezione extra costa{" "}
            <span className="font-semibold text-white/80">
              {formatPrice(PRICING.sectionAddon)}
            </span>{" "}
            — attivi solo quelle che ti servono per club, scout e agenzie.
          </p>
        </motion.div>

        {/* Base vs addon explainer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mb-16"
        >
          <div className="rounded-2xl border border-white/10 bg-white/3 p-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
              {PRICING.baseLabel}
            </p>
            <p className="mt-2 font-display text-2xl font-black text-white">
              Card + Presentazione
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/50">
              Profilo, dati atleta, ruolo, biometria e URL dedicato. È il punto
              di partenza di ogni pacchetto Elite o Legend.
            </p>
          </div>
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/4 p-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-400">
              {PRICING.sectionLabel}
            </p>
            <p className="mt-2 font-display text-2xl font-black text-white">
              {formatPrice(PRICING.sectionAddon)}{" "}
              <span className="text-base font-medium text-white/40">
                / sezione
              </span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/50">
              Pitch scout, highlights, gallery e altre 6 sezioni — modulari,
              attivabili una alla volta quando ne hai bisogno.
            </p>
          </div>
        </motion.div>

        {/* Sections grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {PLAYER_PAGE_SECTIONS.map((section, i) => (
            <motion.article
              key={section.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="group relative overflow-hidden rounded-xl border border-white/5 bg-white/2 p-5 transition-all duration-300 hover:border-white/10 hover:bg-white/4"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <h3 className="text-sm font-bold uppercase tracking-tight text-white">
                  {section.name}
                </h3>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-2.5 py-1 text-[10px] font-bold text-cyan-400">
                  <Plus className="h-2.5 w-2.5" />
                  {formatPrice(PRICING.sectionAddon)}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-white/45">
                {section.description}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 text-center text-xs text-white/30"
        >
          Esempio: Elite ({formatPrice(9.99)}) + Pitch scout + Highlights ={" "}
          {formatPrice(9.99 + 7.99 * 2)}
        </motion.p>
      </div>
    </section>
  );
}
