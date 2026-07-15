"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2 } from "lucide-react";
import {
  BASKETBALL_ROLES,
  buildWhatsAppMessage,
  getWhatsAppUrl,
  INITIAL_ORDER_FORM,
  validateOrderForm,
  type OrderFormData,
} from "@/lib/order-form";
import { formatPrice, type CardModel } from "@/lib/constants";
import { PLAYER_PAGE_SECTIONS, PRICING } from "@/lib/pricing";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface OrderFormModalProps {
  model: CardModel | null;
  onClose: () => void;
}

function Field({
  label,
  required,
  children,
  className,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("flex flex-col gap-1.5", className)}>
      <span className="text-[10px] font-semibold uppercase tracking-wider text-white/40">
        {label}
        {required && <span className="text-cyan-400"> *</span>}
      </span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2.5 text-sm text-white placeholder:text-white/25 outline-none transition-colors focus:border-cyan-500/40 focus:bg-white/6";

export function OrderFormModal({ model, onClose }: OrderFormModalProps) {
  const [form, setForm] = useState<OrderFormData>(INITIAL_ORDER_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.body.style.overflow = model ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [model]);

  if (!model) return null;

  const modelName = model === "elite" ? "Elite" : "Legend";

  function update<K extends keyof OrderFormData>(key: K, value: OrderFormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError(null);
  }

  function toggleSection(id: string) {
    setForm((prev) => ({
      ...prev,
      extraSections: prev.extraSections.includes(id)
        ? prev.extraSections.filter((s) => s !== id)
        : [...prev.extraSections, id],
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!model) return;

    const validationError = validateOrderForm(form);
    if (validationError) {
      setError(validationError);
      return;
    }

    const message = buildWhatsAppMessage(model, form);
    const url = getWhatsAppUrl(message);

    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-100 flex items-end justify-center bg-black/80 backdrop-blur-sm sm:items-center sm:p-6"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-white/10 bg-zinc-950 shadow-2xl sm:rounded-2xl"
        >
          <div className="flex shrink-0 items-center justify-between border-b border-white/5 px-6 py-5">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-400">
                Richiesta {modelName}
              </p>
              <h2 className="font-display text-2xl font-black uppercase tracking-tight text-white">
                Crea la tua card
              </h2>
            </div>
            <button
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:text-white"
              aria-label="Chiudi"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {submitted ? (
            <div className="flex flex-col items-center gap-6 px-6 py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
                <CheckCircle2 className="h-8 w-8 text-green-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  WhatsApp aperto
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/50">
                  Invia il messaggio precompilato, poi{" "}
                  <strong className="text-white/80">
                    mandaci le foto in chat
                  </strong>{" "}
                  per la card e il sito. Quando è tutto pronto, riceverai il
                  link di pagamento.
                </p>
              </div>
              <ul className="w-full max-w-sm space-y-2 text-left text-xs text-white/40">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">1.</span>
                  Invia il messaggio su WhatsApp
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">2.</span>
                  Allega le foto per card e player page
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">3.</span>
                  Attendi il link di pagamento da CardSeason
                </li>
              </ul>
              <Button onClick={onClose}>Chiudi</Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-1 flex-col overflow-hidden"
            >
              <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6">
                <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 px-4 py-3 text-sm text-white/60">
                  Compila i dati e invia su WhatsApp.{" "}
                  <strong className="text-white/80">
                    Le foto le mandi direttamente in chat
                  </strong>{" "}
                  dopo l&apos;invio. Pagamento solo quando card e player page
                  sono pronte.
                </div>

                <fieldset className="space-y-4">
                  <legend className="mb-4 text-xs font-bold uppercase tracking-wider text-white/60">
                    Contatti
                  </legend>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Nome" required>
                      <input
                        className={inputClass}
                        value={form.firstName}
                        onChange={(e) => update("firstName", e.target.value)}
                        placeholder="Ilario"
                      />
                    </Field>
                    <Field label="Cognome" required>
                      <input
                        className={inputClass}
                        value={form.lastName}
                        onChange={(e) => update("lastName", e.target.value)}
                        placeholder="Simonetti"
                      />
                    </Field>
                    <Field label="Email" required>
                      <input
                        type="email"
                        className={inputClass}
                        value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                        placeholder="nome@email.com"
                      />
                    </Field>
                    <Field label="Telefono" required>
                      <input
                        type="tel"
                        className={inputClass}
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        placeholder="+39 333 123 4567"
                      />
                    </Field>
                    <Field label="Instagram" className="sm:col-span-2">
                      <input
                        className={inputClass}
                        value={form.instagram}
                        onChange={(e) => update("instagram", e.target.value)}
                        placeholder="@username"
                      />
                    </Field>
                  </div>
                </fieldset>

                <fieldset className="space-y-4">
                  <legend className="mb-4 text-xs font-bold uppercase tracking-wider text-white/60">
                    Dati atleta
                  </legend>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Numero maglia" required>
                      <input
                        className={inputClass}
                        value={form.jerseyNumber}
                        onChange={(e) => update("jerseyNumber", e.target.value)}
                        placeholder="7"
                      />
                    </Field>
                    <Field label="Ruolo" required>
                      <select
                        className={inputClass}
                        value={form.role}
                        onChange={(e) => update("role", e.target.value)}
                      >
                        {BASKETBALL_ROLES.map((role) => (
                          <option key={role} value={role} className="bg-zinc-900">
                            {role}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Altezza (cm)" required>
                      <input
                        className={inputClass}
                        value={form.height}
                        onChange={(e) => update("height", e.target.value)}
                        placeholder="200"
                      />
                    </Field>
                    <Field label="Classe / Anno nascita" required>
                      <input
                        className={inputClass}
                        value={form.birthYear}
                        onChange={(e) => update("birthYear", e.target.value)}
                        placeholder="2004"
                      />
                    </Field>
                    <Field label="Nazionalità">
                      <input
                        className={inputClass}
                        value={form.nationality}
                        onChange={(e) => update("nationality", e.target.value)}
                        placeholder="Italia"
                      />
                    </Field>
                    <Field label="Stagione">
                      <input
                        className={inputClass}
                        value={form.season}
                        onChange={(e) => update("season", e.target.value)}
                        placeholder="2025/26"
                      />
                    </Field>
                    <Field label="Club attuale" required className="sm:col-span-2">
                      <input
                        className={inputClass}
                        value={form.club}
                        onChange={(e) => update("club", e.target.value)}
                        placeholder="Benacquista Assicurazioni Latina"
                      />
                    </Field>
                    <Field label="Campionato" required className="sm:col-span-2">
                      <input
                        className={inputClass}
                        value={form.league}
                        onChange={(e) => update("league", e.target.value)}
                        placeholder="Serie B · LNP · Girone B"
                      />
                    </Field>
                  </div>
                </fieldset>

                <fieldset className="space-y-4">
                  <legend className="mb-4 text-xs font-bold uppercase tracking-wider text-white/60">
                    Statistiche stagione
                  </legend>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {(
                      [
                        ["ppg", "PPG"],
                        ["rpg", "RPG"],
                        ["apg", "APG"],
                        ["games", "Partite"],
                        ["mpg", "MPG"],
                        ["fgPct", "FG%"],
                        ["threePtPct", "3PT%"],
                        ["ftPct", "FT%"],
                      ] as const
                    ).map(([key, label]) => (
                      <Field key={key} label={label}>
                        <input
                          className={inputClass}
                          value={form[key]}
                          onChange={(e) => update(key, e.target.value)}
                        />
                      </Field>
                    ))}
                  </div>
                </fieldset>

                <Field label="Descrizione del tuo modo di giocare" required>
                  <textarea
                    className={cn(inputClass, "min-h-[100px] resize-none")}
                    value={form.playingStyle}
                    onChange={(e) => update("playingStyle", e.target.value)}
                    placeholder="Es. Ala fisica che segna sotto canestro, buona difesa in area, sinistra già utile in penetrazione..."
                  />
                </Field>

                <fieldset className="space-y-4">
                  <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-white/60">
                    Sezioni extra ({formatPrice(PRICING.sectionAddon)} cad.)
                  </legend>
                  <p className="text-xs text-white/35">
                    Opzionali — puoi aggiungerle anche dopo
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {PLAYER_PAGE_SECTIONS.map((section) => (
                      <label
                        key={section.id}
                        className={cn(
                          "flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-3 transition-colors",
                          form.extraSections.includes(section.id)
                            ? "border-cyan-500/30 bg-cyan-500/10"
                            : "border-white/5 bg-white/2 hover:border-white/10"
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={form.extraSections.includes(section.id)}
                          onChange={() => toggleSection(section.id)}
                          className="mt-0.5 accent-cyan-400"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium text-white/80">
                            {section.name}
                          </span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-white/40">
                            {section.description}
                          </span>
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>

              <div className="shrink-0 border-t border-white/5 bg-zinc-950 px-6 py-5">
                {error && (
                  <p className="mb-3 text-center text-sm text-red-400">{error}</p>
                )}
                <Button type="submit" size="lg" className="w-full">
                  Invia
                </Button>
                <p className="mt-3 text-center text-xs text-white/40">
                  Invia la richiesta al nostro WhatsApp · allega le foto in chat
                </p>
                <p className="mt-1 text-center text-[10px] text-white/25">
                  Pagamento quando card e player page sono pronte
                </p>
              </div>
            </form>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
