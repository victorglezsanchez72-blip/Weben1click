import { Reveal } from "./Reveal";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Básico",
    price: "45€",
    features: ["2 cambios al mes", "Soporte", "Actualizaciones", "Copias de seguridad"],
    featured: false,
  },
  {
    name: "Premium",
    price: "65€",
    features: [
      "6 cambios mensuales",
      "Soporte prioritario",
      "Actualizaciones",
      "Optimización continua",
      "Copias de seguridad",
      "Pequeñas mejoras",
    ],
    featured: true,
  },
];

export function Pricing() {
  return (
    <section id="tarifas" className="relative mx-auto max-w-5xl px-6 py-32">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-[13px] font-medium uppercase tracking-[0.2em] text-gradient">Tarifas</p>
        <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.2rem)] font-semibold leading-tight tracking-[-0.02em]">
          Simple. Transparente. Sin sorpresas.
        </h2>
        <p className="mt-5 text-lg font-light leading-relaxed text-muted-foreground">
          Tu web siempre cuidada, actualizada y funcionando.
        </p>
      </Reveal>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.1}>
            <div
              className={`relative h-full rounded-3xl p-9 transition-all duration-500 hover:-translate-y-1.5 ${
                p.featured ? "glass-strong" : "glass"
              }`}
              style={p.featured ? { boxShadow: "var(--shadow-glow)" } : undefined}
            >
              {p.featured && (
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-px"
                  style={{ background: "var(--gradient-accent)" }}
                />
              )}
              <h3 className="text-lg font-medium tracking-tight">{p.name}</h3>
              <div className="mt-5 flex items-baseline gap-1.5">
                <span className={`text-5xl font-semibold tracking-tight ${p.featured ? "text-gradient" : ""}`}>
                  {p.price}
                </span>
                <span className="text-sm font-light text-muted-foreground">/mes</span>
              </div>
              <ul className="mt-8 space-y-3.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-[15px] font-light text-muted-foreground">
                    <span
                      className="flex size-5 shrink-0 items-center justify-center rounded-full"
                      style={{
                        background: "var(--gradient-accent-soft)",
                        border: "1px solid oklch(0.66 0.16 262 / 25%)",
                      }}
                    >
                      <Check className="size-3 text-primary" strokeWidth={2} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contacto"
                className={`${p.featured ? "btn-primary" : "btn-ghost"} mt-9 w-full`}
              >
                Empezar mi proyecto
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
