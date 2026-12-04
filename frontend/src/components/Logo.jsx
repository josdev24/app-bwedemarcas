import { Link } from "react-router-dom";

export const LogoMark = ({ className = "h-8 w-8" }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <rect width="32" height="32" rx="7" fill="#0A1F44" />
    <rect x="8" y="6" width="4.5" height="20" fill="#FFFFFF" />
    <path d="M12.5 6h2.75a4.75 4.75 0 0 1 0 9.5H12.5z" fill="#2563EB" />
    <path d="M12.5 15.5h3.75a5.25 5.25 0 0 1 0 10.5H12.5z" fill="#00C2FF" />
  </svg>
);

export const Logo = () => (
  <Link to="/" data-testid="header-logo-link" className="group flex items-center gap-2.5">
    <LogoMark className="h-8 w-8 transition-transform duration-500 group-hover:rotate-[-8deg]" />
    <span className="font-display text-[17px] font-bold tracking-tight text-ink sm:text-lg">
      Bwe de Marcas
    </span>
  </Link>
);
