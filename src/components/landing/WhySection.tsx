import { Reveal } from "./Reveal";
import {
  Users,
  ShieldCheck,
  Clock,
  Sparkles,
  PhoneCall,
  CalendarCheck,
  TrendingUp,
} from "lucide-react";

const benefits = [
  { icon: Users, title: "Más clientes", desc: "Tu negocio aparece cuando te buscan. Y convence." },
  { icon: ShieldCheck, title: "Más confianza", desc: "Una web cuidada transmite seriedad desde el primer segundo." },
  { icon: Clock, title: "Disponible 24 horas", desc: "Tu escaparate nunca cierra. Ni festivos, ni madrugadas." },
  { icon: Sparkles, title: "Imagen profesional", desc: "La diferencia entre parecer uno más o ser la referencia." },
  { icon: PhoneCall, title: "Más llamadas", desc: "Cada visita encuentra tu teléfono en un solo toque." },
  { icon: CalendarCheck, title: "Más reservas", desc: "Tus clientes reservan solos, sin esperas ni llamadas perdidas." },
  { icon: TrendingUp, title: "Más ventas", desc: "Una web diseñada para convertir visitas en ingresos reales." },
];

export function WhySection() {
  return (
    <section id="porque" className="relative mx-auto max-w-7xl px-6 py-32">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-[13px] font-medium uppercase tracking-[0.2em] text-gradient">Por qué</p>
        <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.2rem)] font-semibold leading-tight tracking-[-0.02em]">
          Una web profesional lo cambia todo.
        </h2>
        <p className="mt-5 text-lg font-light leading-relaxed text-muted-foreground">
          No es un gasto. Es la inversión con mayor retorno que puede hacer un negocio local.
        </p>
      </Reveal>

      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((b, i) => (
          <Reveal key={b.title} delay={i * 0.06} className={i === 6 ? "sm:col-span-2 lg:col-span-1" : ""}>
            <div className="glass group h-full rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-foreground/15">
              <div
                className="mb-5 flex size-11 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:scale-110"
                style={{
                  background: "var(--gradient-accent-soft)",
                  border: "1px solid oklch(0.66 0.16 262 / 25%)",
                }}
              >
                <b.icon className="size-5 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-medium tracking-tight">{b.title}</h3>
              <p className="mt-2 text-[15px] font-light leading-relaxed text-muted-foreground">
                {b.desc}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
