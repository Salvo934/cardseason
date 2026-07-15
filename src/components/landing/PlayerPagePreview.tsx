"use client";

import { motion } from "framer-motion";
import {
  ExternalLink,
  Play,
  TrendingUp,
  Video,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EXAMPLE_PLAYER, SITE } from "@/lib/constants";

function formatStat(value: number): string {
  return Number.isInteger(value) ? value.toFixed(1) : String(value);
}

const STAT_PILLS = [
  { label: "PPG", value: formatStat(EXAMPLE_PLAYER.stats.ppg) },
  { label: "AST", value: formatStat(EXAMPLE_PLAYER.stats.apg) },
  { label: "REB", value: formatStat(EXAMPLE_PLAYER.stats.rpg) },
  { label: "3PT%", value: `${EXAMPLE_PLAYER.stats.threePt}%` },
];

const SECTIONS = [
  { icon: TrendingUp, label: "Pitch scout" },
  { icon: BarChart3, label: "Statistiche" },
  { icon: Video, label: "Video & clip" },
  { icon: Play, label: "Highlights" },
];

export function PlayerPagePreview() {
  return (
    <section
      id="player-page"
      className="relative overflow-hidden border-t border-white/5 bg-black py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,229,255,0.05)_0%,transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
              Player page · Basket
            </p>
            <h2 className="font-display text-balance text-4xl font-black uppercase tracking-tighter text-white sm:text-5xl">
              La scheda che
              <br />
              <span className="text-white/50">i club vogliono vedere.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-white/50 lg:mx-0">
              Pitch scout, statistiche LNP, video, status mercato e highlights
              mensili — tutto in una player page professionale, pronta da
              condividere con procuratori e società.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 lg:items-start">
              <div className="flex w-full max-w-md items-center gap-3 rounded-xl border border-white/5 bg-white/2 px-4 py-3">
                <div className="h-2 w-2 shrink-0 rounded-full bg-green-400" />
                <code className="truncate text-sm text-white/60">
                  {EXAMPLE_PLAYER.slug}.{SITE.host}
                </code>
              </div>
              <p className="text-xs text-white/35">
                Dominio dedicato, SEO ottimizzato per scouting e visibilità
              </p>
            </div>

            <div className="mt-8 flex flex-col items-center lg:items-start">
              <Button
                href={EXAMPLE_PLAYER.url}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="md"
                className="gap-2"
              >
                Vedi esempio live
                <ExternalLink className="h-3.5 w-3.5" />
              </Button>
              <p className="mt-2 text-xs text-white/35">
                Basato su{" "}
                <a
                  href={EXAMPLE_PLAYER.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400/70 hover:text-cyan-400"
                >
                  ilariosimonetti7.katahero.com
                </a>
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative mx-auto w-full max-w-lg lg:mx-0 lg:max-w-none"
          >
            <div className="absolute -inset-4 rounded-3xl bg-linear-to-br from-cyan-500/10 via-transparent to-white/5 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 shadow-2xl shadow-cyan-500/5">
              <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
                </div>
                <div className="ml-3 min-w-0 flex-1 rounded-md bg-white/5 px-3 py-1">
                  <span className="block truncate text-[10px] text-white/35">
                    ilariosimonetti7.katahero.com
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-cyan-500/20 to-white/5 font-display text-2xl font-black text-cyan-400">
                      #{EXAMPLE_PLAYER.number}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-cyan-400">
                        {EXAMPLE_PLAYER.role} · {EXAMPLE_PLAYER.league}
                      </p>
                      <h3 className="font-display text-xl font-black uppercase leading-tight text-white sm:text-2xl">
                        {EXAMPLE_PLAYER.name}
                      </h3>
                      <p className="mt-1 text-[10px] leading-relaxed text-white/40">
                        Classe {EXAMPLE_PLAYER.birthYear} · {EXAMPLE_PLAYER.height}{" "}
                        · {EXAMPLE_PLAYER.club}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-green-500/30 bg-green-500/10 px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-green-400">
                    Live
                  </span>
                </div>

                <div className="mb-5 rounded-lg border border-white/5 bg-white/2 px-3 py-2">
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-white/35">
                    Status mercato
                  </p>
                  <p className="text-xs font-medium text-white/80">
                    {EXAMPLE_PLAYER.status}
                  </p>
                </div>

                <div className="mb-5 grid grid-cols-4 gap-2">
                  {STAT_PILLS.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-white/5 bg-white/2 px-2 py-2 text-center"
                    >
                      <p className="font-display text-lg font-black text-white">
                        {stat.value}
                      </p>
                      <p className="text-[9px] uppercase tracking-wider text-white/35">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mb-5 rounded-lg border border-cyan-500/10 bg-cyan-500/3 p-3">
                  <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-wider text-cyan-400">
                    Pitch scout · 30 secondi
                  </p>
                  <p className="text-[11px] leading-relaxed text-white/55">
                    {EXAMPLE_PLAYER.pitch}
                  </p>
                </div>

                <div className="mb-4 flex flex-wrap gap-1.5">
                  {SECTIONS.map((section) => {
                    const Icon = section.icon;
                    return (
                      <span
                        key={section.label}
                        className="inline-flex items-center gap-1 rounded-full border border-white/5 bg-white/2 px-2.5 py-1 text-[9px] text-white/50"
                      >
                        <Icon className="h-2.5 w-2.5" />
                        {section.label}
                      </span>
                    );
                  })}
                </div>

                <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  Highlights stagione
                </p>
                <div className="space-y-2">
                  {EXAMPLE_PLAYER.highlights.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 rounded-lg border border-white/5 bg-white/2 p-2.5"
                    >
                      <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-cyan-500/20 bg-cyan-500/5">
                        <Play className="h-2 w-2 text-cyan-400" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[9px] font-semibold uppercase tracking-wider text-cyan-400">
                            {item.type}
                          </span>
                          <span className="shrink-0 text-[9px] text-white/25">
                            {item.date}
                          </span>
                        </div>
                        <p className="truncate text-[11px] font-semibold text-white">
                          {item.title}
                        </p>
                        <p className="text-[10px] text-white/35">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">
                  <p className="text-[9px] text-white/25">
                    {EXAMPLE_PLAYER.stats.games} gare · {EXAMPLE_PLAYER.stats.mpg}{" "}
                    mpg · FG {EXAMPLE_PLAYER.stats.fg}%
                  </p>
                  <p className="text-[9px] text-white/25">Player Card</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
