import { Link, Navigate, useParams } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { MaskedLines, Reveal } from "../components/MaskedLines";
import { NewsGrid } from "../components/NewsCard";
import { ARTICLES, categoryLabel, findArticle } from "../data/articles";

const EASE = [0.16, 1, 0.3, 1];

export default function Article() {
  const { slug } = useParams();
  const a = findArticle(slug);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  if (!a) return <Navigate to="/" replace />;
  const related = ARTICLES.filter((x) => x.slug !== a.slug).sort((x) => (x.category === a.category ? -1 : 1)).slice(0, 3);

  return (
    <main data-testid="article-page" key={slug}>
      <motion.div style={{ scaleX }} className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left bg-brand" data-testid="article-progress" />
      <article className="wrap pt-10 sm:pt-16">
        <div className="mx-auto max-w-4xl">
          <Link to="/" data-testid="article-back-link" className="group inline-flex items-center gap-2 text-sm text-slate-500 transition-colors duration-300 hover:text-ink">
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" /> Voltar
          </Link>
          <Link to={`/categoria/${a.category}`} data-testid="article-category" className="mt-12 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-brand">
            <span className="h-2 w-2 bg-brand" /> {categoryLabel(a.category)}
          </Link>
          <MaskedLines lines={a.lines ?? [a.title]} testId="article-title" className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-ink sm:text-5xl lg:text-6xl" />
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.5 }} className="mt-7 max-w-2xl text-lg text-slate-600 md:text-xl" data-testid="article-subtitle">
            {a.subtitle}
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.7 }} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-slate-200 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500" data-testid="article-meta">
            <span className="text-ink">{a.author}</span><span>{a.date}</span><span>{a.read} de leitura</span>
          </motion.div>
        </div>

        <motion.div initial={{ clipPath: "inset(10% 8% 10% 8%)" }} animate={{ clipPath: "inset(0% 0% 0% 0%)" }} transition={{ duration: 1.4, ease: EASE, delay: 0.3 }} className="mt-14 aspect-[4/3] overflow-hidden rounded-[4px] bg-slate-100 sm:aspect-[21/9]">
          <motion.img initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease: EASE, delay: 0.3 }} src={a.image} alt={a.title} className="h-full w-full object-cover" data-testid="article-image" />
        </motion.div>

        <div className="mx-auto mt-16 max-w-2xl space-y-7 text-[17px] leading-[1.8] text-slate-700 sm:mt-20 sm:text-lg" data-testid="article-body">
          {a.body.map((p, i) => (
            <Reveal key={i}>
              <p className={i === 0 ? "text-xl leading-[1.7] text-ink first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[4.2rem] first-letter:font-bold first-letter:leading-[0.85] first-letter:text-brand sm:text-[21px]" : ""}>{p}</p>
              {i === 1 && (
                <blockquote className="my-14 border-l-2 border-brand pl-6 font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-3xl" data-testid="article-quote">
                  “{a.quote}”
                </blockquote>
              )}
            </Reveal>
          ))}
        </div>
      </article>

      <section className="wrap mt-28 border-t border-slate-200 pt-16" data-testid="related-section">
        <Reveal className="mb-12 flex items-end justify-between">
          <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">Leia também</h2>
        </Reveal>
        <NewsGrid articles={related} testId="related-grid" />
      </section>
    </main>
  );
}
