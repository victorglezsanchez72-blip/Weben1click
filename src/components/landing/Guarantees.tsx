import { Reveal } from "./Reveal";
import {
  Gem,
  Zap,
  Smartphone,
  Search,
  Server,
  Lock,
  Expand,
} from "lucide-react";

const items = [
  { icon: Gem, title: "Diseño exclusivo", desc: "Nada de plantillas. Tu web, única." },
  { icon: Zap, title: "Carga rápida", desc: "Optimizada al milisegundo." },
  { icon: Smartphone, title: "Responsive", desc: "Perfecta en cualquier pantalla." },
  { icon: Search, title: "SEO preparado", desc: "Lista para posicionar en Google." },
  { icon: Server, title: "Hosting compatible", desc: "Funciona donde tú necesites." },
  { icon: Lock, title: "Seguridad", desc: "Protegida y siempre actualizada." },
  { icon: Expand, title: "Escalable", desc: "Crece al ritmo de tu negocio." },
];

export function Guarantees() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-32">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-[13px] font-medium uppercase tracking-[0.2em] text-gradient">Garantías</p>
        <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.2rem)] font-semibold leading-tight tracking-[-0.02em]">
          Cada web incluye lo importante.
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.05} className={i === 6 ? "lg:col-start-2" : ""}>
            <div className="glass group h-full rounded-3xl p-6 text-center transition-all duration-500 hover:-translate-y-1 hover:border-foreground/15">
              <div
                className="mx-auto mb-4 flex size-10 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:scale-110"
                style={{
                  background: "var(--gradient-accent-soft)",
                  border: "1px solid oklch(0.66 0.16 262 / 25%)",
                }}
              >
                <it.icon className="size-[18px] text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="text-[15px] font-medium tracking-tight">{it.title}</h3>
              <p className="mt-1.5 text-[13px] font-light text-muted-foreground">{it.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
