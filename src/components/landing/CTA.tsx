"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function CTA() {
  return (
    <section className="relative overflow-hidden bg-black py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03)_0%,transparent_60%)]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-4xl px-6 text-center lg:px-8"
      >
        <h2 className="font-display text-4xl font-black uppercase tracking-tighter text-white sm:text-5xl lg:text-6xl">
          Pronto a creare
          <br />
          <span className="text-white/30">la tua leggenda?</span>
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-lg text-white/50">
          Unisciti ai cestisti che stanno già condividendo card e player page
          con club, scout e agenzie.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="#modelli" size="lg">
            Scegli il tuo modello
          </Button>
          <Button href="#faq" variant="secondary" size="lg">
            Hai domande?
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
