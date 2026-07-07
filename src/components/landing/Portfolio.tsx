import { Reveal } from "./Reveal";
import { motion } from "motion/react";

interface Mock {
  name: string;
  sector: string;
  headline: string;
  sub: string;
  cta: string;
  hue: string; // accent tint for the mini-site
}

const mocks: Mock[] = [
  { name: "Clínica Dental Norte", sector: "Dentista", headline: "Sonríe sin miedo", sub: "Primera visita gratuita", cta: "Pedir cita", hue: "oklch(0.66 0.16 262 / 18%)" },
  { name: "Casa Olivo", sector: "Restaurante", headline: "Cocina de mercado", sub: "Reserva tu mesa hoy", cta: "Reservar", hue: "oklch(0.62 0.14 60 / 18%)" },
  { name: "Estudio Vera", sector: "Arquitecto", headline: "Espacios con alma", sub: "Proyectos residenciales", cta: "Ver proyectos", hue: "oklch(0.7 0.05 200 / 18%)" },
  { name: "Atelier 21", sector: "Peluquería", headline: "Tu mejor versión", sub: "Cita online en 30 segundos", cta: "Reservar cita", hue: "oklch(0.62 0.16 340 / 18%)" },
  { name: "Hotel Mirador", sector: "Hotel", headline: "Despierta frente al mar", sub: "Escapadas desde 89€", cta: "Ver habitaciones", hue: "oklch(0.65 0.13 230 / 18%)" },
  { name: "Clínica Vitalia", sector: "Clínica", headline: "Tu salud, primero", sub: "Especialistas certificados", cta: "Pedir consulta", hue: "oklch(0.68 0.12 160 / 18%)" },
];

function MiniSite({ m }: { m: Mock }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
      {/* browser bar */}
      <div className="flex items-center gap-1.5 border-b border-border px-3.5 py-2.5">
        <span className="size-1.5 rounded-full bg-surface-2" />
        <span className="size-1.5 rounded-full bg-surface-2" />
        <span className="size-1.5 rounded-full bg-surface-2" />
      </div>
      <div className="relative p-5" style={{ background: `radial-gradient(ellipse 90% 70% at 50% -10%, ${m.hue}, transparent 70%)` }}>
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold">{m.name}</span>
          <div className="flex gap-2">
            <span className="h-1.5 w-6 rounded-full bg-foreground/15" />
            <span className="h-1.5 w-6 rounded-full bg-foreground/15" />
          </div>
        </div>
        <p className="mt-6 text-lg font-semibold tracking-tight">{m.headline}</p>
        <p className="mt-1 text-[11px] font-light text-muted-foreground">{m.sub}</p>
        <div className="mt-4 inline-flex rounded-full px-3.5 py-1.5 text-[10px] font-medium" style={{ background: "var(--gradient-accent)" }}>
          {m.cta}
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-12 rounded-lg border border-border bg-surface" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function Portfolio() {
  return (
    <section id="portfolio" className="relative mx-auto max-w-7xl px-6 py-32">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-[13px] font-medium uppercase tracking-[0.2em] text-gradient">Portfolio</p>
        <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.2rem)] font-semibold leading-tight tracking-[-0.02em]">
          Así podría verse tu negocio.
        </h2>
        <p className="mt-5 text-lg font-light leading-relaxed text-muted-foreground">
          Conceptos diseñados para cada tipo de negocio local.
        </p>
      </Reveal>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {mocks.map((m, i) => (
          <Reveal key={m.name} delay={i * 0.05}>
            <motion.div
              data-cursor-hover
              whileHover={{ y: -8, rotateX: 3, rotateY: -3, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              style={{ transformStyle: "preserve-3d", perspective: 900 }}
              className="group relative"
            >
              <MiniSite m={m} />
              {/* hover glow */}
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ boxShadow: "var(--shadow-glow)" }}
              />
              <div className="mt-4 flex items-center justify-between px-1">
                <span className="text-sm font-medium">{m.sector}</span>
                <span className="text-[12px] font-light text-muted-foreground">Concepto</span>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
