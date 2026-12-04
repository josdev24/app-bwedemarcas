import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MaskedLines } from "./MaskedLines";
import { categoryLabel } from "../data/articles";

const EASE = [0.16, 1, 0.3, 1];

const RotatingBadge = () => (
  <motion.div
    className="pointer-events-none absolute -top-10 right-4 z-10 h-24 w-24 sm:-top-14 sm:right-10 sm:h-32 sm:w-32"
    initial={{ opacity: 0, scale: 0.6 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.9, ease: EASE, delay: 1.1 }}
  >
    <svg viewBox="0 0 120 120" className="h-full w-full animate-spin-slow">
      <defs><path id="circ" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs>
      <circle cx="60" cy="60" r="58" fill="#FFFFFF" />
      <text className="fill-ink font-mono text-[10.5px] uppercase tracking-[0.32em]">
        <textPath href="#circ">Destaque da semana · Destaque da semana ·</textPath>
      </text>
    </svg>
    <span className="absolute inset-0 m-auto h-3 w-3 rounded-full bg-brand" />
  </motion.div>
);

export const Hero = ({ article }) => {
  const frame = useRef(null);
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [3, -3]), { stiffness: 120, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-4, 4]), { stiffness: 120, damping: 20 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  if (!article) return null;
  return (
    <section className="wrap pb-20 pt-12 sm:pt-20 lg:pb-28" data-testid="hero-section">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.05 }} className="mb-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500 sm:mb-10">
        <span className="h-2 w-2 bg-brand" />
        <span className="text-ink" data-testid="hero-category">{categoryLabel(article.category)}</span>
        <span className="h-px w-8 bg-slate-300" />
        <span>{article.date}</span>
      </motion.div>

      <Link to={`/materia/${article.slug}`} data-testid="hero-title-link" className="block">
        <MaskedLines
          lines={article.lines}
          testId="hero-title"
          className="font-display text-[2.15rem] font-bold leading-[1.02] tracking-[-0.035em] text-ink sm:text-6xl lg:text-[5.6rem]"
        />
      </Link>

      <div className="mt-8 flex flex-col gap-6 sm:mt-10 md:flex-row md:items-end md:justify-between">
        <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.6 }} className="max-w-xl text-base text-slate-600 md:text-lg" data-testid="hero-subtitle">
          {article.subtitle}
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}>
          <Link to={`/materia/${article.slug}`} data-testid="hero-read-button" className="group inline-flex items-center gap-3 rounded-full bg-ink py-3 pl-6 pr-3 text-sm font-medium text-white transition-[background-color] duration-300 hover:bg-brand">
            Ler matéria
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-transform duration-500 group-hover:translate-x-1">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </motion.div>
      </div>

      <div className="relative mt-14 sm:mt-20" style={{ perspective: 1400 }}>
        <RotatingBadge />
        <Link to={`/materia/${article.slug}`} data-testid="hero-image-link" onMouseMove={onMove} onMouseLeave={onLeave}>
          <motion.div
            ref={frame}
            style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
            initial={{ clipPath: "inset(18% 12% 18% 12% round 4px)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 4px)" }}
            transition={{ duration: 1.5, ease: EASE, delay: 0.35 }}
            className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-slate-900 sm:aspect-[16/9] lg:aspect-[21/9]"
          >
            <motion.img
              src={article.image}
              alt={article.title}
              style={{ y }}
              initial={{ scale: 1.35 }}
              animate={{ scale: 1.18 }}
              transition={{ duration: 2, ease: EASE, delay: 0.35 }}
              className="absolute inset-0 h-full w-full object-cover"
              data-testid="hero-image"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/40 via-transparent to-transparent" />
          </motion.div>
        </Link>
      </div>
    </section>
  );
};
