import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Logo } from "./Logo";
import { CATEGORIES } from "../data/articles";

const NavItems = ({ idPrefix }) =>
  CATEGORIES.map((c) => (
    <NavLink
      key={c.slug}
      to={`/categoria/${c.slug}`}
      data-testid={`${idPrefix}-${c.slug}`}
      className={({ isActive }) =>
        `relative py-1 text-[15px] font-medium transition-colors duration-300 ${isActive ? "text-ink" : "text-slate-500 hover:text-ink"}`
      }
    >
      {({ isActive }) => (
        <>
          {c.label}
          {isActive && (
            <motion.span layoutId={`${idPrefix}-underline`} className="absolute -bottom-0.5 left-0 h-[2px] w-full bg-brand" />
          )}
        </>
      )}
    </NavLink>
  ));

export const Header = ({ onSearch }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-header"
      className={`sticky top-0 z-40 bg-white/85 backdrop-blur-xl backdrop-saturate-150 transition-[border-color] duration-500 border-b ${scrolled ? "border-slate-200" : "border-transparent"}`}
    >
      <div className="wrap flex h-[72px] items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-10 md:flex" data-testid="header-nav">
          <NavItems idPrefix="nav" />
        </nav>
        <button
          onClick={onSearch}
          data-testid="header-search-button"
          aria-label="Buscar"
          className="group flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-ink transition-[background-color,border-color,color] duration-300 hover:border-ink hover:bg-ink hover:text-white"
        >
          <Search className="h-[17px] w-[17px] transition-transform duration-300 group-hover:scale-110" strokeWidth={1.8} />
        </button>
      </div>
      <nav className="wrap flex h-11 items-center gap-7 border-t border-slate-100 md:hidden" data-testid="header-nav-mobile">
        <NavItems idPrefix="nav-mobile" />
      </nav>
    </header>
  );
};
