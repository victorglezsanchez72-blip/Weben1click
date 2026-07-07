import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";

const faqs = [
  {
    q: "¿Cuánto tarda en estar lista mi web?",
    a: "Normalmente entre 1 y 2 semanas desde que hablamos contigo. Diseñamos, revisamos juntos y publicamos sin que tengas que preocuparte de nada técnico.",
  },
  {
    q: "¿Necesito saber de tecnología?",
    a: "En absoluto. Nosotros nos encargamos de todo: diseño, dominio, publicación, seguridad y mantenimiento. Tú solo nos cuentas tu negocio.",
  },
  {
    q: "¿Qué incluye la cuota mensual?",
    a: "Cambios en tu web, soporte cercano, actualizaciones, copias de seguridad y la tranquilidad de que tu web siempre está cuidada y funcionando.",
  },
  {
    q: "¿Puedo cambiar de plan más adelante?",
    a: "Sí, puedes pasar de Básico a Premium (o al revés) en cualquier momento, sin permanencias ni letra pequeña.",
  },
  {
    q: "¿La web será mía?",
    a: "Sí. Tu web y tu dominio son tuyos. Trabajamos con total transparencia y sin ataduras.",
  },
  {
    q: "¿Y si ya tengo una web antigua?",
    a: "Perfecto. La rediseñamos por completo manteniendo tu dominio, y notarás la diferencia desde el primer día.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="glass overflow-hidden rounded-3xl">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-4 px-7 py-5 text-left"
        aria-expanded={open}
      >
        <span className="text-[16px] font-medium tracking-tight">{q}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="flex size-7 shrink-0 items-center justify-center rounded-full border border-border"
        >
          <Plus className="size-3.5 text-muted-foreground" strokeWidth={1.5} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 160, damping: 24 }}
          >
            <p className="px-7 pb-6 text-[15px] font-light leading-relaxed text-muted-foreground">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="relative mx-auto max-w-3xl px-6 py-32">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-[13px] font-medium uppercase tracking-[0.2em] text-gradient">FAQ</p>
        <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.2rem)] font-semibold leading-tight tracking-[-0.02em]">
          Preguntas frecuentes.
        </h2>
      </Reveal>

      <div className="mt-14 space-y-4">
        {faqs.map((f, i) => (
          <Reveal key={f.q} delay={i * 0.04}>
            <FaqItem q={f.q} a={f.a} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
