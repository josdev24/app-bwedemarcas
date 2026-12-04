import { Hero } from "../components/Hero";
import { Marquee } from "../components/Marquee";
import { NewsGrid } from "../components/NewsCard";
import { Reveal } from "../components/MaskedLines";
import { LEAD, LATEST } from "../data/articles";

export default function Home() {
  return (
    <main data-testid="home-page">
      <Hero article={LEAD} />
      <Marquee />
      <section className="wrap pt-24 sm:pt-32" data-testid="latest-section">
        <Reveal className="mb-14 flex items-end justify-between gap-6 sm:mb-20">
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">Últimas</h2>
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">Edição de hoje</span>
        </Reveal>
        <NewsGrid articles={LATEST} />
      </section>
    </main>
  );
}
