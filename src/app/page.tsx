import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { CardSelector } from "@/components/landing/CardSelector";
import { PlayerPageAddons } from "@/components/landing/PlayerPageAddons";
import { Features } from "@/components/landing/Features";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { PlayerPagePreview } from "@/components/landing/PlayerPagePreview";
import { FAQ } from "@/components/landing/FAQ";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CardSelector />
        <PlayerPageAddons />
        <Features />
        <HowItWorks />
        <PlayerPagePreview />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
