import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const particles = [
  { left: "8%", top: "18%", size: 4, delay: 0 },
  { left: "16%", top: "70%", size: 3, delay: 1.2 },
  { left: "78%", top: "12%", size: 5, delay: 0.6 },
  { left: "88%", top: "58%", size: 3, delay: 2 },
  { left: "60%", top: "85%", size: 4, delay: 1.6 },
  { left: "35%", top: "8%", size: 3, delay: 0.9 },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const yMock = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="mesh-bg relative flex min-h-screen items-center overflow-hidden">
      {/* floating particles */}
      {particles.map((p, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background: "var(--gradient-accent)",
            opacity: 0.5,
          }}
          animate={{ y: [0, -24, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 7 + i, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}

      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 px-6 pb-20 pt-36 lg:grid-cols-[1.1fr_1fr] lg:pt-28">
        <motion.div style={{ y: yText, opacity }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 60, damping: 16, delay: 0.3 }}
            className="glass mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] text-muted-foreground"
          >
            <span className="size-1.5 rounded-full" style={{ background: "var(--gradient-accent)" }} />
            Webs premium para negocios locales
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ type: "spring", stiffness: 50, damping: 16, delay: 0.4 }}
            className="text-[clamp(2.6rem,6vw,4.8rem)] font-semibold leading-[1.05] tracking-[-0.03em]"
          >
            Creamos la página web que tu negocio{" "}
            <span className="text-gradient">merece.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 50, damping: 16, delay: 0.55 }}
            className="mt-7 max-w-xl text-lg font-light leading-relaxed text-muted-foreground"
          >
            En solo un clic transformamos la presencia digital de tu negocio con una web moderna,
            rápida y diseñada para convertir visitas en clientes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 50, damping: 16, delay: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-budget-modal"))}
              className="btn-primary"
            >
              Solicitar presupuesto
            </button>
            <a href="#proceso" className="btn-ghost">
              Ver cómo trabajamos
            </a>
          </motion.div>
        </motion.div>

        {/* 3D floating web mockup */}
        <motion.div
          style={{ y: yMock, opacity, perspective: 1400 }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 40, damping: 14, delay: 0.6 }}
          className="relative hidden lg:block"
        >
          <div className="animate-float-slow" style={{ transformStyle: "preserve-3d" }}>
            <div
              className="glass-strong relative overflow-hidden rounded-3xl"
              style={{
                transform: "rotateY(-14deg) rotateX(7deg)",
                boxShadow: "var(--shadow-soft), var(--shadow-glow)",
              }}
            >
              {/* browser bar */}
              <div className="flex items-center gap-2 border-b border-border px-5 py-3.5">
                <span className="size-2.5 rounded-full bg-surface-2" />
                <span className="size-2.5 rounded-full bg-surface-2" />
                <span className="size-2.5 rounded-full bg-surface-2" />
                <div className="ml-4 h-6 flex-1 rounded-full bg-surface px-3 text-[10px] leading-6 text-muted-foreground/60">
                  tunegocio.es
                </div>
              </div>
              {/* fake site */}
              <div className="space-y-4 p-6">
                <div className="h-3 w-24 rounded-full" style={{ background: "var(--gradient-accent)" }} />
                <div className="h-5 w-4/5 rounded-full bg-surface-2" />
                <div className="h-5 w-3/5 rounded-full bg-surface-2" />
                <div className="h-3 w-2/3 rounded-full bg-surface" />
                <div className="flex gap-3 pt-2">
                  <div className="h-8 w-28 rounded-full" style={{ background: "var(--gradient-accent-soft)", border: "1px solid oklch(0.66 0.16 262 / 30%)" }} />
                  <div className="h-8 w-24 rounded-full border border-border bg-surface" />
                </div>
                <div className="grid grid-cols-3 gap-3 pt-3">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="h-20 rounded-2xl border border-border bg-surface" />
                  ))}
                </div>
              </div>
              {/* reflection sheen */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(115deg, transparent 30%, oklch(1 0 0 / 6%) 45%, transparent 60%)",
                }}
              />
            </div>

            {/* floating glass chips */}
            <motion.div
              className="glass-strong absolute -left-10 top-16 rounded-2xl px-4 py-3"
              style={{ transform: "translateZ(60px)" }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <p className="text-[11px] text-muted-foreground">Nueva reserva</p>
              <p className="text-[13px] font-medium">Hoy · 19:30</p>
            </motion.div>
            <motion.div
              className="glass-strong absolute -right-6 bottom-10 rounded-2xl px-4 py-3"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <p className="text-[11px] text-muted-foreground">Valoración</p>
              <p className="text-[13px] font-medium text-gradient">★★★★★ 4,9</p>
            </motion.div>
          </div>

          {/* glow under mockup */}
          <div
            aria-hidden
            className="absolute -bottom-16 left-1/2 h-32 w-3/4 -translate-x-1/2 rounded-full blur-3xl"
            style={{ background: "var(--gradient-accent)", opacity: 0.12 }}
          />
        </motion.div>
      </div>

      {/* scroll hint */}
      <motion.div
        aria-hidden
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[11px] tracking-[0.2em] text-muted-foreground/50"
        animate={{ y: [0, 6, 0], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 2.4, repeat: Infinity }}
      >
        DESLIZA
      </motion.div>
    </section>
  );
}
