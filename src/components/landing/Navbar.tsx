import { motion } from "motion/react";

const links = [
  { label: "Por qué", href: "#porque" },
  { label: "Proceso", href: "#proceso" },
  { label: "Tarifas", href: "#tarifas" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 80, damping: 16, delay: 0.2 }}
      className="fixed inset-x-0 top-4 z-[80] flex justify-center px-4"
    >
      <nav className="glass flex w-full max-w-3xl items-center justify-between rounded-full px-6 py-3">
        <a href="#" className="text-[15px] font-semibold tracking-tight">
          WebEn<span className="text-gradient">1</span>Click
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] font-normal text-muted-foreground transition-colors duration-300 hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </div>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("open-budget-modal"))}
          className="btn-primary !px-4 !py-2 !text-[13px]"
        >
          Hablemos
        </button>
      </nav>
    </motion.header>
  );
}
