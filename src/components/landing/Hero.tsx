"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, type PanInfo } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HERO, SITE } from "@/lib/constants";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
};

const SHOWCASE_CARDS = [
  {
    src: "/cards/showcase/card-1.png",
    width: 1024,
    height: 1024,
    alt: "Card atleta stile vintage",
  },
  {
    src: "/cards/showcase/card-2.png",
    width: 415,
    height: 580,
    alt: "Card atleta classica Topps",
  },
  {
    src: "/cards/showcase/card-3.png",
    width: 819,
    height: 1024,
    alt: "Card atleta Net Marvels",
  },
  {
    src: "/cards/showcase/card-4.png",
    width: 726,
    height: 1024,
    alt: "Card atleta Knicks retro",
  },
  {
    src: "/cards/showcase/card-5.png",
    width: 733,
    height: 1024,
    alt: "Card atleta Bulls neon",
  },
] as const;

const marqueeItems = [
  "Serie B",
  "LNP",
  "Scouting",
  "Player page",
  "Highlights",
  "Status mercato",
];

function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0">
      <motion.div
        animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-32 top-1/4 h-[480px] w-[480px] rounded-full bg-cyan-500/7 blur-[100px]"
      />
      <motion.div
        animate={{ opacity: [0.3, 0.5, 0.3], x: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-24 bottom-1/4 h-[360px] w-[360px] rounded-full bg-white/4 blur-[80px]"
      />

      <div
        className="absolute inset-0 opacity-28"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage:
            "radial-gradient(ellipse at 40% 35%, black 0%, transparent 72%)",
        }}
      />

      <svg
        className="absolute right-0 top-1/2 h-[min(90vw,720px)] w-[min(90vw,720px)] -translate-y-1/2 translate-x-1/3 opacity-4"
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="200" cy="200" r="180" stroke="white" strokeWidth="0.75" />
        <circle cx="200" cy="200" r="120" stroke="white" strokeWidth="0.5" />
        <path
          d="M 200 20 A 180 180 0 0 1 200 380"
          stroke="white"
          strokeWidth="0.75"
        />
        <line x1="20" y1="200" x2="380" y2="200" stroke="white" strokeWidth="0.5" />
      </svg>

      <div className="absolute inset-0 bg-linear-to-b from-black/20 via-transparent to-black" />
      <div
        className="absolute inset-0 opacity-4"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}

function LinkPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-md lg:max-w-none"
    >
      <div className="absolute -inset-6 rounded-3xl bg-linear-to-br from-cyan-500/10 via-transparent to-white/5 blur-2xl" />

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/3 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.8)] backdrop-blur-md"
      >
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/10" />
          <div className="ml-2 flex-1 truncate rounded-md bg-black/40 px-3 py-1.5 text-[11px] text-white/35">
            {SITE.host}/tuo-nome
          </div>
        </div>

        <div className="space-y-5 p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-400/80">
                Player page
              </p>
              <p className="mt-1 font-display text-2xl font-black uppercase tracking-tight text-white">
                #7 · Ala piccola
              </p>
            </div>
            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-emerald-300/80">
              Live
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[
              { label: "PPG", value: "5.7" },
              { label: "AST", value: "1.0" },
              { label: "REB", value: "1.8" },
              { label: "3PT", value: "31%" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-white/5 bg-black/30 px-2 py-2.5 text-center"
              >
                <p className="font-display text-lg font-bold text-white">{stat.value}</p>
                <p className="text-[9px] uppercase tracking-wider text-white/30">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <div className="h-1.5 w-full rounded-full bg-white/5">
              <div className="h-full w-3/4 rounded-full bg-linear-to-r from-cyan-400/60 to-cyan-400/20" />
            </div>
            <div className="flex justify-between text-[10px] uppercase tracking-wider text-white/25">
              <span>Pitch scout</span>
              <span>Highlights · Gallery</span>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="absolute -bottom-4 -left-3 rounded-full border border-white/10 bg-black/80 px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider text-white/50 backdrop-blur-sm sm:-left-6"
      >
        1 link · tutto incluso
      </motion.div>
    </motion.div>
  );
}

const CAROUSEL_INTERVAL_MS = 3500;
const CAROUSEL_PAUSE_MS = 5000;

const carouselSpring = {
  type: "spring" as const,
  stiffness: 280,
  damping: 28,
  mass: 0.85,
};

const centerCardVariants = {
  enter: (direction: number) => ({
    x: direction * 140,
    opacity: 0,
    scale: 0.78,
    rotateY: direction * -28,
    filter: "blur(10px)",
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    rotateY: 0,
    filter: "blur(0px)",
  },
  exit: (direction: number) => ({
    x: direction * -140,
    opacity: 0,
    scale: 0.78,
    rotateY: direction * 28,
    filter: "blur(10px)",
  }),
};

function MobileCardCarousel() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const pauseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const count = SHOWCASE_CARDS.length;
  const activeCard = SHOWCASE_CARDS[active];

  const goTo = useCallback(
    (index: number) => {
      setActive((current) => {
        const next = ((index % count) + count) % count;
        if (next !== current) {
          const forward = (next - current + count) % count;
          setDirection(forward <= count / 2 ? 1 : -1);
        }
        return next;
      });
    },
    [count]
  );

  const goNext = useCallback(() => {
    setDirection(1);
    setActive((i) => (i + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setActive((i) => (i - 1 + count) % count);
  }, [count]);

  const pauseAutoplay = useCallback(() => {
    setPaused(true);
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    pauseTimerRef.current = setTimeout(() => setPaused(false), CAROUSEL_PAUSE_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (paused) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const id = setInterval(goNext, CAROUSEL_INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, goNext]);

  function handleDragEnd(_: unknown, info: PanInfo) {
    const threshold = 48;
    if (info.offset.x < -threshold) {
      goNext();
      pauseAutoplay();
    } else if (info.offset.x > threshold) {
      goPrev();
      pauseAutoplay();
    }
  }

  const prevIndex = (active - 1 + count) % count;
  const nextIndex = (active + 1) % count;

  const sideImageClass =
    "h-auto max-h-[240px] w-[180px] object-contain opacity-90 drop-shadow-[0_16px_32px_rgba(0,0,0,0.55)]";
  const centerImageClass =
    "h-auto max-h-[280px] w-[210px] object-contain drop-shadow-[0_28px_56px_rgba(0,0,0,0.65)] drop-shadow-[0_0_40px_rgba(0,229,255,0.18)]";

  return (
    <motion.div
      {...fadeUp}
      transition={{ duration: 0.7, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
      className="relative -mx-2 mt-6 lg:hidden"
      onPointerDown={pauseAutoplay}
    >
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-56 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(0,229,255,0.14)_0%,transparent_70%)]" />

      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.1}
        onDragEnd={handleDragEnd}
        className="relative flex h-[300px] items-center justify-center touch-pan-y"
        style={{ perspective: "1200px" }}
      >
        {[
          { offset: -1, index: prevIndex },
          { offset: 1, index: nextIndex },
        ].map(({ offset, index }) => {
          const card = SHOWCASE_CARDS[index];
          return (
            <motion.div
              key={`side-${offset}`}
              layout
              animate={{
                x: offset * 132,
                scale: 0.82,
                opacity: 0.32,
                rotateY: offset * -18,
              }}
              transition={carouselSpring}
              className="pointer-events-none absolute"
              style={{ transformStyle: "preserve-3d", zIndex: 5 }}
            >
              <motion.div
                key={card.src}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
              >
                <Image
                  src={card.src}
                  alt=""
                  aria-hidden
                  width={card.width}
                  height={card.height}
                  className={sideImageClass}
                  sizes="180px"
                  draggable={false}
                />
              </motion.div>
            </motion.div>
          );
        })}

        <AnimatePresence mode="popLayout" custom={direction} initial={false}>
          <motion.button
            key={active}
            type="button"
            custom={direction}
            variants={centerCardVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={carouselSpring}
            aria-label={activeCard.alt}
            aria-current="true"
            onClick={pauseAutoplay}
            className="absolute z-20 border-0 bg-transparent p-0"
            style={{ transformStyle: "preserve-3d" }}
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <Image
                src={activeCard.src}
                alt={activeCard.alt}
                width={activeCard.width}
                height={activeCard.height}
                className={centerImageClass}
                priority
                sizes="210px"
                draggable={false}
              />
              <motion.div
                initial={{ opacity: 0.6, x: direction * -40 }}
                animate={{ opacity: 0, x: direction * 80 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="pointer-events-none absolute inset-0 bg-linear-to-r from-transparent via-white/25 to-transparent"
              />
            </motion.div>
          </motion.button>
        </AnimatePresence>
      </motion.div>

      <div className="mt-2 flex items-center justify-center gap-2">
        {SHOWCASE_CARDS.map((item, i) => (
          <button
            key={item.src}
            type="button"
            aria-label={`Card ${i + 1}`}
            aria-current={i === active ? "true" : undefined}
            onClick={() => {
              goTo(i);
              pauseAutoplay();
            }}
            className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-300 ${
              i === active ? "w-6 bg-white/10" : "w-1.5 bg-white/20"
            }`}
          >
            {i === active && !paused && (
              <motion.span
                key={active}
                className="absolute inset-0 origin-left rounded-full bg-cyan-400"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: CAROUSEL_INTERVAL_MS / 1000,
                  ease: "linear",
                }}
              />
            )}
            {i === active && paused && (
              <span className="absolute inset-0 rounded-full bg-cyan-400" />
            )}
          </button>
        ))}
      </div>

      <p className="mt-3 text-center text-[10px] uppercase tracking-[0.25em] text-white/25">
        Auto · swipe · Elite & Legend
      </p>
    </motion.div>
  );
}

function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div className="relative overflow-hidden border-t border-white/5 py-4">
      <div className="absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r from-black to-transparent" />
      <div className="absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l from-black to-transparent" />
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="flex w-max gap-10"
      >
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-10 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/20"
          >
            {item}
            <span className="h-1 w-1 rounded-full bg-cyan-400/40" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative flex flex-col overflow-hidden bg-black lg:min-h-svh">
      <HeroBackground />

      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-6 top-32 hidden h-40 w-px origin-top bg-linear-to-b from-transparent via-cyan-400/60 to-transparent lg:left-8 lg:top-36 xl:left-[max(2rem,calc((100vw-80rem)/2+2rem))]"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-none items-start px-6 pb-6 pt-20 sm:pt-24 lg:flex-1 lg:px-8 lg:pb-12 lg:pt-28">
        <div className="grid w-full items-start gap-16 lg:grid-cols-2 lg:gap-12 xl:gap-20">
          <div className="max-w-xl lg:max-w-none lg:pl-2 xl:pl-4">
            <motion.span
              {...fadeUp}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/4 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/50 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400/40 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
              </span>
              {HERO.eyebrow}
            </motion.span>

            <h1 className="font-display text-balance uppercase tracking-[-0.04em]">
              <motion.span
                {...fadeUp}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="block text-4xl font-black leading-[0.9] text-white sm:text-6xl lg:text-[5.5rem] lg:leading-[0.88] xl:text-[6.5rem]"
              >
                {HERO.headline[0]}
              </motion.span>
              <motion.span
                {...fadeUp}
                transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="mt-1 block text-4xl font-black leading-[0.9] text-white/50 sm:text-6xl lg:text-[5.5rem] lg:leading-[0.88] xl:text-[6.5rem]"
              >
                {HERO.headline[1]}
              </motion.span>
            </h1>

            <motion.p
              {...fadeUp}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 max-w-lg text-base leading-relaxed text-white/45 sm:text-lg"
            >
              {HERO.subheadline}
            </motion.p>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8"
            >
              <Button href="#modelli" size="lg" className="group min-w-[220px] gap-2">
                {HERO.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <a
                href="#player-page"
                className="group inline-flex items-center gap-2 text-sm font-medium text-white/40 transition-colors hover:text-white"
              >
                {HERO.ctaSecondary}
                <span className="block h-px w-0 bg-white transition-all duration-300 group-hover:w-5" />
              </a>
            </motion.div>

            <motion.p
              {...fadeUp}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 text-xs uppercase tracking-[0.2em] text-white/25"
            >
              {HERO.priceLine}
            </motion.p>

            <MobileCardCarousel />
          </div>

          <div className="hidden lg:block">
            <LinkPreview />
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="relative pb-6"
      >
        <Marquee />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-28 left-1/2 hidden -translate-x-1/2 lg:bottom-32 lg:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/20">
            Scroll
          </span>
          <div className="h-10 w-px bg-linear-to-b from-white/25 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
