"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { OrderFormModal } from "@/components/order/OrderFormModal";
import { CARD_MODELS, formatPrice, type CardModel } from "@/lib/constants";
import { PRICING } from "@/lib/pricing";

export function CardSelector() {
  const [selected, setSelected] = useState<CardModel>("legend");
  const [orderModel, setOrderModel] = useState<CardModel | null>(null);
  const active = CARD_MODELS.find((m) => m.id === selected)!;

  return (
    <>
      {orderModel && (
        <OrderFormModal
          model={orderModel}
          onClose={() => setOrderModel(null)}
        />
      )}
    <section id="modelli" className="relative bg-black py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Scegli il tuo stile
          </p>
          <h2 className="font-display text-4xl font-black uppercase tracking-tighter text-white sm:text-5xl lg:text-6xl">
            Card + Player page.
            <br />
            <span className="text-white/30">Scegli lo stile.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base text-white/50">
            Prezzo base: card atleta + player page con presentazione. Aggiungi
            le sezioni extra da{" "}
            <span className="text-white/70">
              {formatPrice(PRICING.sectionAddon)}
            </span>{" "}
            ciascuna.
          </p>
        </motion.div>

        {/* Model tabs */}
        <div className="mb-12 flex flex-wrap justify-center gap-4">
          {CARD_MODELS.map((model) => (
            <button
              key={model.id}
              onClick={() => setSelected(model.id)}
              className={`relative flex flex-col items-center rounded-full px-8 py-3 transition-all duration-300 ${
                selected === model.id
                  ? "bg-white text-black"
                  : "border border-white/20 text-white/60 hover:border-white/40 hover:text-white"
              }`}
              aria-pressed={selected === model.id}
            >
              <span className="text-sm font-semibold uppercase tracking-wider">
                {model.name}
              </span>
              <span
                className={`text-[10px] font-medium ${
                  selected === model.id ? "text-black/50" : "text-white/30"
                }`}
              >
                da {formatPrice(model.price)}
              </span>
            </button>
          ))}
        </div>

        {/* Card preview + details */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.5 }}
              className="relative mx-auto w-full max-w-sm lg:max-w-md"
            >
              <div
                className="absolute -inset-4 rounded-3xl opacity-30 blur-2xl"
                style={{
                  background: `radial-gradient(circle, ${active.accent}40 0%, transparent 70%)`,
                }}
              />
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src={active.image}
                  alt={`Card atleta modello ${active.name} - ${active.subtitle}`}
                  width={500}
                  height={700}
                  className="h-auto w-full object-cover"
                />
              </div>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={selected}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-8"
            >
              <div>
                <p
                  className="mb-2 text-xs font-semibold uppercase tracking-[0.2em]"
                  style={{ color: active.accent }}
                >
                  {active.subtitle}
                </p>
                <h3 className="font-display text-4xl font-black uppercase tracking-tighter text-white lg:text-5xl">
                  {active.name}
                </h3>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-white/60">
                  {active.description}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/3 px-4 py-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  Incluso nel prezzo base
                </p>
                <p className="mt-1 text-sm font-medium text-white/80">
                  Card atleta + Player page con presentazione
                </p>
                <a
                  href="#sezioni"
                  className="mt-2 inline-block text-xs text-cyan-400/80 hover:text-cyan-400"
                >
                  Sezioni extra da {formatPrice(PRICING.sectionAddon)} →
                </a>
              </div>

              <ul className="flex flex-col gap-4">
                {active.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                      style={{ backgroundColor: `${active.accent}20` }}
                    >
                      <Check
                        className="h-3 w-3"
                        style={{ color: active.accent }}
                      />
                    </div>
                    <span className="text-sm text-white/70">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-6">
                <div>
                  <p className="text-xs uppercase tracking-wider text-white/40">
                    {PRICING.baseLabel}
                  </p>
                  <p className="font-display text-5xl font-black text-white">
                    {formatPrice(active.price)}
                  </p>
                  <p className="mt-1 text-xs text-white/35">
                    Card + presentazione · sezioni a parte
                  </p>
                </div>
                <Button
                  size="lg"
                  className="sm:mb-1"
                  onClick={() => setOrderModel(selected)}
                >
                  Acquista {active.name}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
    </>
  );
}
