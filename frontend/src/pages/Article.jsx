import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowLeft, Users } from "lucide-react";
import { MostRead } from "../components/MostRead";
import { registerView } from "../lib/views";
import { MaskedLines, Reveal } from "../components/MaskedLines";
import { NewsGrid } from "../components/NewsCard";
import { Seo, SITE, SITE_NAME } from "../components/Seo";
import { ShareButtons } from "../components/ShareButtons";
import { ARTICLES, categoryLabel, findArticle, isoDate, shareImage } from "../data/articles";

const clip = (s, n = 158) => (s.length > n ? `${s.slice(0, n - 1).replace(/\s+\S*$/, "")}…` : s);

const articleLd = (a) => ({
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  headline: a.title,
  description: a.subtitle,
  image: [`${SITE}/og/${a.slug}.jpg`, shareImage(a.image)],
  datePublished: isoDate(a.date),
  articleSection: categoryLabel(a.category),
  inLanguage: "pt-BR",
  mainEntityOfPage: `${SITE}/materia/${a.slug}`,
  author: { "@type": "Organization", name: a.author },
  publisher: { "@type": "NewsMediaOrganization", name: SITE_NAME, logo: { "@type": "ImageObject", url: `${SITE}/apple-touch-icon.png` } },
});

const EASE = [0.16, 1, 0.3, 1];

export default function Article() {
  const { slug } = useParams();
  const a = findArticle(slug);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const [readers, setReaders] = useState(null);

  useEffect(() => {
    let alive = true;
    setReaders(null);
    if (a) registerView(a.slug).then((n) => { if (alive) setReaders(n); });
    return () => { alive = false; };
  }, [a]);
  if (!a) return <Navigate to="/" replace />;
  const related = ARTICLES.filter((x) => x.slug !== a.slug).sort((x) => (x.category === a.category ? -1 : 1)).slice(0, 3);

  return (
    <main data-testid="article-page" key={slug}>
      <Seo
        title={`${a.title} | ${SITE_NAME}`}
        description={clip(`${a.subtitle} ${a.body[0]}`)}
        path={`/materia/${a.slug}`}
        image={`${SITE}/og/${a.slug}.jpg`}
        type="article"
        jsonLd={articleLd(a)}
      />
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
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.7 }} className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-slate-200 py-3" data-testid="article-meta">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
              <span className="text-ink">{a.author}</span><span>{a.date}</span><span>{a.read} de leitura</span>
              {readers !== null && (
                <span className="flex items-center gap-1.5 text-ink" data-testid="article-readers">
                  <Users className="h-3.5 w-3.5 text-brand" strokeWidth={2} />
                  {readers.toLocaleString("pt-BR")} {readers === 1 ? "leitor" : "leitores"}
                </span>
              )}
            </div>
            <ShareButtons title={a.title} idPrefix="share-top" />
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
          <Reveal className="flex items-center justify-between gap-4 border-t border-slate-200 pt-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">Compartilhe</span>
            <ShareButtons title={a.title} idPrefix="share-bottom" />
          </Reveal>
        </div>
        <MostRead current={a.slug} refreshKey={readers} />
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
