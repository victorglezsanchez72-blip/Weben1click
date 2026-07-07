import { Reveal } from "./Reveal";

const testimonials = [
  { name: "Marta G.", biz: "Clínica dental", text: "Desde que tenemos la web, las citas online no paran. Fue la mejor decisión del año." },
  { name: "Javier R.", biz: "Restaurante", text: "Las reservas subieron un 40% el primer mes. La web transmite exactamente lo que somos." },
  { name: "Lucía P.", biz: "Peluquería", text: "Mis clientas reservan solas desde el móvil. Yo solo me dedico a lo mío." },
  { name: "Carlos M.", biz: "Reformas", text: "Ahora los clientes me encuentran a mí, y no al revés. Presupuestos cada semana." },
  { name: "Elena S.", biz: "Psicóloga", text: "Una web elegante y cercana, igual que mi consulta. Mis pacientes lo notan." },
  { name: "Andrés T.", biz: "Taller mecánico", text: "Pensaba que una web no era para mí. Ahora no entiendo cómo trabajaba sin ella." },
];

function Card({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <figure className="glass w-[340px] shrink-0 rounded-3xl p-7">
      <blockquote className="text-[15px] font-light leading-relaxed text-foreground/90">
        “{t.text}”
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span
          className="flex size-9 items-center justify-center rounded-full text-[13px] font-medium"
          style={{ background: "var(--gradient-accent-soft)", border: "1px solid oklch(0.66 0.16 262 / 25%)" }}
        >
          {t.name.charAt(0)}
        </span>
        <div>
          <p className="text-[13px] font-medium">{t.name}</p>
          <p className="text-[12px] font-light text-muted-foreground">{t.biz}</p>
        </div>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const doubled = [...testimonials, ...testimonials];
  return (
    <section className="relative overflow-hidden py-32">
      <Reveal className="mx-auto max-w-2xl px-6 text-center">
        <p className="text-[13px] font-medium uppercase tracking-[0.2em] text-gradient">Testimonios</p>
        <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.2rem)] font-semibold leading-tight tracking-[-0.02em]">
          Negocios que ya dieron el paso.
        </h2>
      </Reveal>

      <div className="relative mt-16">
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-background to-transparent" aria-hidden />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-background to-transparent" aria-hidden />

        <div className="flex gap-6 animate-marquee w-max">
          {doubled.map((t, i) => (
            <Card key={i} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
