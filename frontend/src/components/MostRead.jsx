import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./MaskedLines";
import { fetchMostRead } from "../lib/views";
import { ARTICLES, LATEST, categoryLabel, findArticle } from "../data/articles";

const pick = (rows, current) => {
  const ranked = rows.map((r) => findArticle(r?.slug)).filter((a) => a && a.slug !== current);
  const fill = [...ARTICLES.filter((a) => a.lead), ...LATEST].filter((a) => a.slug !== current && !ranked.includes(a));
  return [...ranked, ...fill].slice(0, 3);
};

export const MostRead = ({ current, refreshKey }) => {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    let alive = true;
    fetchMostRead().then((r) => { if (alive) setRows(r); });
    return () => { alive = false; };
  }, [current, refreshKey]);

  const list = pick(rows, current);

  return (
    <Reveal className="mx-auto mt-24 max-w-2xl" >
      <div data-testid="most-read-section">
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">Mais lidas da semana</p>
        <ol className="divide-y divide-slate-200 border-y border-slate-200">
          {list.map((a, i) => (
            <li key={a.slug}>
              <Link to={`/materia/${a.slug}`} data-testid={`most-read-item-${i + 1}`} className="group flex items-start gap-5 py-5">
                <span className="font-mono text-sm text-brand">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1">
                  <span className="block font-mono text-[10.5px] uppercase tracking-[0.2em] text-slate-500">{categoryLabel(a.category)}</span>
                  <span className="mt-1 block font-display text-base font-semibold leading-snug tracking-[-0.01em] text-ink sm:text-lg">
                    <span className="link-underline">{a.title}</span>
                  </span>
                </span>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  );
};
