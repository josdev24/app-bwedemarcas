import { Link } from "react-router-dom";
import { Reveal } from "./MaskedLines";
import { categoryLabel } from "../data/articles";

export const NewsCard = ({ article, index = 0 }) => (
  <Reveal delay={(index % 3) * 0.1}>
    <Link to={`/materia/${article.slug}`} data-testid={`news-card-${article.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-slate-100">
        <img
          src={article.image}
          alt={article.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
        />
        <span className="absolute inset-0 origin-bottom scale-y-0 bg-brand/10 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />
      </div>
      <p className="mt-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-brand" data-testid={`news-card-tag-${article.slug}`}>
        <span className="h-1.5 w-1.5 bg-brand transition-[width] duration-500 group-hover:w-5" />
        {categoryLabel(article.category)}
      </p>
      <h3 className="mt-3 font-display text-xl font-semibold leading-[1.22] tracking-[-0.02em] text-ink sm:text-[22px]">
        <span className="link-underline">{article.title}</span>
      </h3>
    </Link>
  </Reveal>
);

export const NewsGrid = ({ articles, testId = "news-grid" }) => (
  <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-20" data-testid={testId}>
    {articles.map((a, i) => <NewsCard key={a.slug} article={a} index={i} />)}
  </div>
);
