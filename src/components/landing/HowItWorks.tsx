"use client";

import { motion } from "framer-motion";
import { STEPS } from "@/lib/constants";

export function HowItWorks() {
  return (
    <section id="come-funziona" className="relative bg-black py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Semplicissimo
          </p>
          <h2 className="font-display text-4xl font-black uppercase tracking-tighter text-white sm:text-5xl">
            Tre passi.
            <br />
            <span className="text-white/30">Sei online.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative flex flex-col gap-4"
            >
              <span className="font-display text-6xl font-black text-white/10 lg:text-7xl">
                {step.step}
              </span>
              <h3 className="text-xl font-bold uppercase tracking-tight text-white">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/50">
                {step.description}
              </p>
              {i < STEPS.length - 1 && (
                <div className="absolute -right-6 top-8 hidden h-px w-12 bg-linear-to-r from-white/10 to-transparent md:block" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
