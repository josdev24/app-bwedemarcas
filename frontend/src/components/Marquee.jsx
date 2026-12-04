import { Fragment } from "react";
import { LogoMark } from "./Logo";

const WORDS = ["Marcas", "Negócios", "Mercado", "Tecnologia", "Inteligência artificial", "Design", "Inovação"];

const Row = ({ hidden }) => (
  <div className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14" aria-hidden={hidden}>
    {WORDS.map((w, i) => (
      <Fragment key={w}>
        <span className={`whitespace-nowrap font-display text-4xl font-semibold tracking-[-0.03em] sm:text-6xl lg:text-7xl ${i % 2 ? "text-outline" : "text-ink"}`}>
          {w}
        </span>
        <LogoMark className="h-7 w-7 shrink-0 sm:h-9 sm:w-9" />
      </Fragment>
    ))}
  </div>
);

export const Marquee = () => (
  <section className="overflow-hidden border-y border-slate-200 py-8 sm:py-12" data-testid="editorial-marquee">
    <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
      <Row />
      <Row hidden />
    </div>
  </section>
);
