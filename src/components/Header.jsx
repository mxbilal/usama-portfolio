import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuHardHat } from "react-icons/lu";

const links = [
  { href: "#experience", num: "01", label: "Experience" },
  { href: "#research", num: "02", label: "Research" },
  { href: "#skills", num: "03", label: "Skills" },
  { href: "#education", num: "04", label: "Education" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-base/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[88rem] items-center justify-between px-5 py-3.5 sm:px-8 lg:px-12">
        <a href="#top" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-[#F5F2EB] shadow-sm transition-transform group-hover:scale-105">
            <LuHardHat size={19} aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="block font-display text-base font-bold tracking-tight text-ink sm:text-lg">
              Engr. Usama Alam
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-widest text-slate sm:block">
              BSc Civil · PEC Registered
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 text-[15px] font-medium text-slate md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group inline-flex items-baseline gap-1.5 transition-colors hover:text-ink"
            >
              <span className="font-mono text-[11px] text-terracotta opacity-75 transition-opacity group-hover:opacity-100">
                {l.num}
              </span>
              <span>{l.label}</span>
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-xl bg-forest px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-forest-deep"
          >
            Contact
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-xl border border-line bg-card md:hidden"
        >
          <span
            className={`h-[2px] w-5 rounded bg-ink transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`}
          />
          <span className={`h-[2px] w-5 rounded bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
          <span
            className={`h-[2px] w-5 rounded bg-ink transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-line bg-card md:hidden"
          >
            <ul className="flex flex-col px-5 py-3">
              {[...links, { href: "#contact", num: "05", label: "Contact" }].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 py-3 font-display text-lg font-medium text-ink transition-colors hover:text-terracotta"
                  >
                    <span className="font-mono text-xs text-terracotta">{l.num}</span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
