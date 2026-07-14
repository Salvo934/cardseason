"use client";

import { motion } from "framer-motion";
import { CreditCard, Globe, Clock, Share2 } from "lucide-react";
import { FEATURES } from "@/lib/constants";

const iconMap = {
  card: CreditCard,
  page: Globe,
  timeline: Clock,
  share: Share2,
};

export function Features() {
  return (
    <section className="relative border-t border-white/5 bg-black py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Prezzi modulari
          </p>
          <h2 className="font-display text-4xl font-black uppercase tracking-tighter text-white sm:text-5xl">
            Base + sezioni.
            <br />
            <span className="text-white/30">Paghi solo ciò che usi.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {FEATURES.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/2 p-8 transition-all duration-500 hover:border-white/10 hover:bg-white/4"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 transition-colors group-hover:bg-cyan-500/10">
                  <Icon className="h-5 w-5 text-white/60 transition-colors group-hover:text-cyan-400" />
                </div>
                <h3 className="mb-3 text-lg font-bold uppercase tracking-tight text-white">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/50">
                  {feature.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
