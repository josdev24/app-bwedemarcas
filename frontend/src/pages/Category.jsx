import { useParams, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MaskedLines } from "../components/MaskedLines";
import { NewsGrid } from "../components/NewsCard";
import { Seo, SITE_NAME } from "../components/Seo";
import { ARTICLES, CATEGORIES } from "../data/articles";

export default function Category() {
  const { slug } = useParams();
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return <Navigate to="/" replace />;
  const list = ARTICLES.filter((a) => a.category === slug);

  return (
    <main className="wrap pt-16 sm:pt-24" data-testid={`category-page-${slug}`}>
      <Seo title={`${cat.label}: notícias de ${cat.label.toLowerCase()} e tecnologia | ${SITE_NAME}`} description={`${cat.line} Acompanhe as últimas notícias de ${cat.label.toLowerCase()} no Bwe de Marcas.`} path={`/categoria/${slug}`} />
      <p className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">
        <span className="h-2 w-2 bg-brand" /> Editoria
      </p>
      <MaskedLines key={slug} lines={[cat.label + "."]} testId="category-title" className="font-display text-6xl font-bold tracking-[-0.045em] text-ink sm:text-8xl lg:text-[9rem] lg:leading-[0.95]" />
      <motion.p key={`${slug}-line`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="mt-8 max-w-xl text-base text-slate-600 md:text-lg">
        {cat.line}
      </motion.p>
      <div className="mt-16 border-t border-slate-200 pt-16 sm:mt-24 sm:pt-20">
        <NewsGrid articles={list} testId="category-grid" />
      </div>
    </main>
  );
}
