import { useState } from "react";
import { Check, Link2, Linkedin } from "lucide-react";

const WhatsApp = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.24-1.37A9.9 9.9 0 1 0 12.04 2Zm0 18.1c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-3.1.82.83-3.03-.2-.31a8.2 8.2 0 1 1 7.02 3.86Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.17.25-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3c-.22.25-.86.84-.86 2.04 0 1.2.88 2.37 1 2.53.12.17 1.73 2.64 4.2 3.7.58.25 1.04.4 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.46-.6 1.66-1.18.2-.58.2-1.08.15-1.18-.07-.1-.23-.17-.48-.29Z" />
  </svg>
);

const btn = "group flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-[color,border-color,background-color] duration-300 hover:border-ink hover:bg-ink hover:text-white";

export const ShareButtons = ({ title, idPrefix = "share" }) => {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? window.location.href : "";
  const wa = `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`;
  const li = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex items-center gap-2" data-testid={`${idPrefix}-buttons`}>
      <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="Compartilhar no WhatsApp" data-testid={`${idPrefix}-whatsapp`} className={btn}>
        <WhatsApp className="h-4 w-4" />
      </a>
      <a href={li} target="_blank" rel="noopener noreferrer" aria-label="Compartilhar no LinkedIn" data-testid={`${idPrefix}-linkedin`} className={btn}>
        <Linkedin className="h-4 w-4" strokeWidth={1.8} />
      </a>
      <button onClick={copy} aria-label="Copiar link" data-testid={`${idPrefix}-copy`} className={btn}>
        {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" strokeWidth={1.8} />}
      </button>
    </div>
  );
};
