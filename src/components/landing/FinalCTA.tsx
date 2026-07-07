import { Reveal } from "./Reveal";
import { motion } from "motion/react";

export function FinalCTA() {
  return (
    <section
      id="contacto"
      className="mesh-bg relative flex min-h-[90vh] items-center justify-center overflow-hidden px-6"
    >
      {/* ambient glow */}
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
        style={{ background: "var(--gradient-accent)", opacity: 0.09 }}
        animate={{ scale: [1, 1.12, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <h2 className="text-[clamp(2.4rem,6vw,4.2rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
            Haz que tu negocio tenga la presencia que{" "}
            <span className="text-gradient">merece.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-12">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-budget-modal"))}
              className="btn-primary !px-10 !py-4 !text-base"
            >
              Solicitar presupuesto
            </button>
          </div>
          <p className="mt-6 text-[14px] font-light text-muted-foreground">
            Sin compromiso. Respuesta rápida.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
