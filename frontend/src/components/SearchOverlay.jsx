import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { ARTICLES, categoryLabel } from "../data/articles";

const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export const SearchOverlay = ({ open, onClose }) => {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return undefined;
    window.__lenis?.stop();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
      setQ("");
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const t = norm(q.trim());
    if (!t) return ARTICLES.slice(0, 4);
    return ARTICLES.filter((a) => norm(`${a.title} ${categoryLabel(a.category)} ${a.subtitle}`).includes(t));
  }, [q]);

  const go = (slug) => {
    onClose();
    navigate(`/materia/${slug}`);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          data-testid="search-overlay"
          className="fixed inset-0 z-50 overflow-y-auto bg-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          data-lenis-prevent
        >
          <div className="wrap pb-24 pt-6">
            <div className="flex justify-end">
              <button onClick={onClose} data-testid="search-close-button" aria-label="Fechar busca" className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 transition-[transform,border-color] duration-300 hover:rotate-90 hover:border-ink">
                <X className="h-5 w-5" strokeWidth={1.8} />
              </button>
            </div>
            <motion.div initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.05 }} className="mx-auto mt-10 max-w-4xl sm:mt-20">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-slate-500">Buscar no portal</p>
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Marcas, IA, varejo…"
                data-testid="search-input"
                className="mt-4 w-full border-b-2 border-ink bg-transparent pb-4 font-display text-3xl font-semibold tracking-tight text-ink outline-none placeholder:text-slate-300 sm:text-5xl"
              />
              <ul className="mt-10 divide-y divide-slate-100" data-testid="search-results">
                {results.map((a) => (
                  <li key={a.slug}>
                    <button onClick={() => go(a.slug)} data-testid={`search-result-${a.slug}`} className="group flex w-full items-start justify-between gap-6 py-5 text-left">
                      <span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand">{categoryLabel(a.category)}</span>
                        <span className="mt-1.5 block font-display text-lg font-semibold leading-snug tracking-tight text-ink transition-colors duration-300 group-hover:text-brand sm:text-xl">{a.title}</span>
                      </span>
                      <ArrowUpRight className="mt-6 h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand" />
                    </button>
                  </li>
                ))}
                {results.length === 0 && <li className="py-8 text-slate-500" data-testid="search-empty">Nenhuma matéria encontrada para “{q}”.</li>}
              </ul>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
