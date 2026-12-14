import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { pages, phone, whatsappUrl } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="relative z-30 mx-auto flex max-w-6xl flex-nowrap items-center gap-3 px-5 py-5 sm:px-8">
        <button aria-label="Open menu" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(true)} className="shrink-0 p-2 text-primary">
          <span className="block h-px w-6 bg-current" /><span className="mt-1.5 block h-px w-6 bg-current" /><span className="mt-1.5 block h-px w-6 bg-current" />
        </button>
        <Link to="/" className="whitespace-nowrap font-display text-xl font-bold text-gold sm:text-2xl">Favvy Enterprises</Link>
      </header>
      <button type="button" aria-label="Close menu" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className={`fixed inset-0 z-40 bg-overlay transition-opacity ${open ? "opacity-100" : "pointer-events-none opacity-0"}`} aria-hidden={!open} />
      <aside id="site-menu" role="dialog" aria-label="Site navigation" aria-modal={open} aria-hidden={!open} inert={!open} className={`fixed inset-y-0 left-0 z-50 h-dvh w-[82vw] max-w-xs overflow-y-auto bg-drawer px-7 py-6 shadow-drawer transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <button aria-label="Close menu" onClick={() => setOpen(false)} className="ml-auto block text-primary"><X strokeWidth={1.5} /></button>
        <nav aria-label="Site pages"><ul className="mt-8">
          {pages.map((p) => (
            <li key={p.to} className="border-b border-divider last:border-0">
              <Link to={p.to} onClick={() => setOpen(false)} className="block py-3 text-primary">{p.label}</Link>
            </li>
          ))}
        </ul></nav>
      </aside>
    </>
  );
}

export function Footer() {
  return (
    <>
      <p className="mx-auto mt-24 max-w-6xl px-5 text-center font-display text-3xl sm:px-8 sm:text-4xl">Dream it. Book it. Enjoy it.</p>
      <footer className="footer-fade mt-8 px-5 pb-8 pt-40 text-center">
        <p className="font-display text-2xl font-bold text-gold">Favvy Enterprises</p>
        <p className="mt-12">WhatsApp/Call: <a className="text-primary" href={`tel:${phone}`}>{phone}</a></p>
        <p className="mt-20 text-xs text-muted-foreground">© 2026 Favvy Enterprises</p>
      </footer>
      <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-30 grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-float">
        <svg viewBox="0 0 24 24" className="size-7 fill-current" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 1.9 17.7L.3 23.6l6.1-1.6A11.8 11.8 0 0 0 20.5 3.5Zm-8.4 18.1a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.6.9 1-3.5-.2-.4a9.8 9.8 0 1 1 8.2 4.6Zm5.4-7.3c-.3-.2-1.8-.9-2-.9-.3-.1-.5-.2-.7.2l-.9 1.1c-.2.2-.3.2-.6.1-1.7-.8-2.8-1.5-3.9-3.4-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1 2.9 1.2 3.1c.1.2 2 3.1 4.9 4.3 1.8.8 2.5.8 3.4.7.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4l-.4-.4Z"/></svg>
      </a>
    </>
  );
}
