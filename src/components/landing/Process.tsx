import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Reveal } from "./Reveal";

const steps = [
  { n: "01", title: "Solicitas presupuesto", desc: "Nos cuentas tu negocio en dos minutos. Sin compromiso." },
  { n: "02", title: "Hablamos contigo", desc: "Una llamada tranquila para entender exactamente lo que necesitas." },
  { n: "03", title: "Diseñamos", desc: "Creamos una web a medida, pensada para tu tipo de cliente." },
  { n: "04", title: "Publicamos", desc: "Tu web sale al mundo, rápida, segura y lista para trabajar." },
  { n: "05", title: "Empiezas a recibir clientes", desc: "Llamadas, reservas y mensajes. Tu web trabaja por ti." },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="proceso" className="relative mx-auto max-w-4xl px-6 py-32">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-[13px] font-medium uppercase tracking-[0.2em] text-gradient">Proceso</p>
        <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.2rem)] font-semibold leading-tight tracking-[-0.02em]">
          De cero a online, sin complicaciones.
        </h2>
      </Reveal>

      <div ref={ref} className="relative mt-20">
        {/* animated line */}
        <div className="absolute left-[22px] top-0 h-full w-px bg-border sm:left-1/2" aria-hidden>
          <motion.div
            className="h-full w-full origin-top"
            style={{ scaleY: lineScale, background: "var(--gradient-accent)" }}
          />
        </div>

        <div className="space-y-14">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={0.05}>
              <div
                className={`relative flex items-start gap-8 pl-14 sm:pl-0 ${
                  i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                {/* node */}
                <div className="absolute left-[13px] top-1 sm:left-1/2 sm:-translate-x-1/2">
                  <div
                    className="flex size-5 items-center justify-center rounded-full border border-border bg-card"
                  >
                    <span className="size-1.5 rounded-full" style={{ background: "var(--gradient-accent)" }} />
                  </div>
                </div>

                <div className={`sm:w-1/2 ${i % 2 === 0 ? "sm:pr-14 sm:text-right" : "sm:pl-14"}`}>
                  <span className="text-[13px] font-medium text-gradient">{s.n}</span>
                  <h3 className="mt-1.5 text-xl font-medium tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-[15px] font-light leading-relaxed text-muted-foreground">
                    {s.desc}
                  </p>
                </div>
                <div className="hidden sm:block sm:w-1/2" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
