import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Resume", href: "/Om_Patil_Resume.pdf", external: true },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-bg/90 backdrop-blur-sm border-b border-line">
      <div className="max-w-5xl mx-auto px-7 sm:px-10 py-5 flex items-center justify-between">
        <a href="#top" className="text-white font-bold text-[15px] tracking-tight">
          Om Suhas Patil
        </a>

        {/* desktop */}
        <nav className="hidden sm:flex items-center gap-8">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.external ? "_blank" : undefined}
              rel={l.external ? "noopener noreferrer" : undefined}
              className="text-[14px] text-muted hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-[13px] font-medium px-5 py-2 border border-white/25 text-white rounded-sm hover:bg-white hover:text-bg transition-colors"
          >
            Contact
          </a>
        </nav>

        {/* mobile hamburger */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="sm:hidden flex flex-col gap-[5px] p-1"
        >
          <span className="block w-5 h-[1.5px] bg-white" />
          <span className="block w-5 h-[1.5px] bg-white" />
          <span className="block w-3 h-[1.5px] bg-white" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="sm:hidden overflow-hidden border-t border-line"
          >
            <div className="flex flex-col px-7 py-4 gap-5">
              {[...LINKS, { label: "Contact", href: "#contact" }].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-sm text-muted hover:text-white transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
