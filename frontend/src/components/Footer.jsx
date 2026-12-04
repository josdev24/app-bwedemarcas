import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { LogoMark } from "./Logo";
import { CATEGORIES } from "../data/articles";

export const Footer = () => (
  <footer className="mt-32 bg-ink text-white" data-testid="site-footer">
    <div className="wrap pb-10 pt-20">
      <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-3">
          <LogoMark className="h-10 w-10" />
          <div>
            <p className="font-display text-xl font-bold tracking-tight">Bwe de Marcas</p>
            <a href="https://gemeaslab.com.br" target="_blank" rel="noopener noreferrer" data-testid="footer-gemeaslab-link" className="group mt-1 inline-flex items-center gap-1 text-sm text-slate-300 transition-colors duration-300 hover:text-cyan">
              Um produto GemeasLab
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
        <nav className="flex flex-wrap gap-x-10 gap-y-4 text-sm text-slate-300" data-testid="footer-links">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} to={`/categoria/${c.slug}`} data-testid={`footer-link-${c.slug}`} className="transition-colors duration-300 hover:text-white">{c.label}</Link>
          ))}
          <a href="mailto:contato@gemeaslab.com.br" data-testid="footer-link-contato" className="transition-colors duration-300 hover:text-white">Contato</a>
        </nav>
      </div>
      <p aria-hidden="true" className="mt-20 select-none whitespace-nowrap font-display text-[15vw] font-bold leading-[0.8] tracking-[-0.06em] text-white/[0.06] lg:text-[12.5rem]">
        Bwe de Marcas
      </p>
      <div className="mt-8 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 sm:flex-row">
        <span>© 2026 bwedemarcas.com.br</span>
        <span>Marcas · Negócios · Mercado</span>
      </div>
    </div>
  </footer>
);
