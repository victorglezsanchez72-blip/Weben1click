import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

/**
 * The signature scroll story: a giant cursor descends, clicks,
 * a light ripple expands, code appears, orders itself into wireframes,
 * blocks, and finally a fully designed web page.
 * ~1600px of scroll (h-[300vh] sticky).
 */

const codeLines = [
  { w: "55%", accent: true },
  { w: "80%" },
  { w: "68%" },
  { w: "40%", accent: true },
  { w: "88%" },
  { w: "60%" },
  { w: "74%" },
  { w: "36%" },
];

function CaptionSequence({ progress }: { progress: MotionValue<number> }) {
  const captions = [
    { text: "Un clic.", range: [0.08, 0.3] as const },
    { text: "El código empieza a trabajar.", range: [0.32, 0.52] as const },
    { text: "Todo toma forma.", range: [0.54, 0.72] as const },
    { text: "Tu web está lista.", range: [0.78, 1] as const },
  ];
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-14 flex justify-center">
      {captions.map((c) => (
        <Caption key={c.text} progress={progress} range={c.range} text={c.text} />
      ))}
    </div>
  );
}

function Caption({
  progress,
  range,
  text,
}: {
  progress: MotionValue<number>;
  range: readonly [number, number];
  text: string;
}) {
  const [a, b] = range;
  const opacity = useTransform(progress, [a, a + 0.05, b - 0.05, b], [0, 1, 1, 0]);
  const y = useTransform(progress, [a, a + 0.05], [16, 0]);
  return (
    <motion.p
      style={{ opacity, y }}
      className="absolute text-lg font-light tracking-tight text-muted-foreground"
    >
      {text}
    </motion.p>
  );
}

export function ClickStory() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // Cursor descends then clicks
  const cursorY = useTransform(scrollYProgress, [0, 0.18], ["-160%", "0%"]);
  const cursorScale = useTransform(scrollYProgress, [0.18, 0.21, 0.24], [1, 0.78, 1]);
  const cursorOpacity = useTransform(scrollYProgress, [0, 0.05, 0.3, 0.38], [0, 1, 1, 0]);

  // Click ripple
  const rippleScale = useTransform(scrollYProgress, [0.2, 0.36], [0, 14]);
  const rippleOpacity = useTransform(scrollYProgress, [0.2, 0.22, 0.36], [0, 0.7, 0]);

  // Layer 1: code lines
  const codeOpacity = useTransform(scrollYProgress, [0.24, 0.32, 0.5, 0.56], [0, 1, 1, 0]);
  const codeY = useTransform(scrollYProgress, [0.24, 0.32], [30, 0]);

  // Layer 2: wireframe
  const wireOpacity = useTransform(scrollYProgress, [0.5, 0.57, 0.7, 0.76], [0, 1, 1, 0]);
  const wireScale = useTransform(scrollYProgress, [0.5, 0.57], [0.96, 1]);

  // Layer 3: final page
  const finalOpacity = useTransform(scrollYProgress, [0.72, 0.82], [0, 1]);
  const finalScale = useTransform(scrollYProgress, [0.72, 0.86], [0.94, 1]);
  const finalBlur = useTransform(scrollYProgress, [0.72, 0.82], ["blur(10px)", "blur(0px)"]);
  const glowOpacity = useTransform(scrollYProgress, [0.78, 0.92], [0, 0.18]);

  // Frame subtle depth
  const frameRotate = useTransform(scrollYProgress, [0, 1], [4, 0]);
  const frameY = useTransform(scrollYProgress, [0, 0.2], [40, 0]);

  return (
    <div ref={ref} className="relative h-[300vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <div className="mesh-bg absolute inset-0" aria-hidden />

        <motion.div
          style={{ rotateX: frameRotate, y: frameY, perspective: 1200 }}
          className="relative w-[min(92vw,760px)]"
        >
          {/* Browser frame */}
          <div
            className="glass-strong relative overflow-hidden rounded-3xl"
            style={{ boxShadow: "var(--shadow-soft)" }}
          >
            <div className="flex items-center gap-2 border-b border-border px-5 py-3.5">
              <span className="size-2.5 rounded-full bg-surface-2" />
              <span className="size-2.5 rounded-full bg-surface-2" />
              <span className="size-2.5 rounded-full bg-surface-2" />
              <div className="ml-4 h-6 flex-1 rounded-full bg-surface px-3 text-[10px] leading-6 text-muted-foreground/60">
                tunuevaweb.es
              </div>
            </div>

            <div className="relative h-[380px] sm:h-[420px]">
              {/* Layer: code */}
              <motion.div
                style={{ opacity: codeOpacity, y: codeY }}
                className="absolute inset-0 space-y-3.5 p-8 font-mono"
              >
                {codeLines.map((l, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="w-5 text-right text-[10px] text-muted-foreground/40">
                      {i + 1}
                    </span>
                    <div
                      className="h-2.5 rounded-full"
                      style={{
                        width: l.w,
                        background: l.accent
                          ? "var(--gradient-accent)"
                          : "var(--surface-2)",
                        opacity: l.accent ? 0.8 : 1,
                      }}
                    />
                  </div>
                ))}
              </motion.div>

              {/* Layer: wireframe */}
              <motion.div
                style={{ opacity: wireOpacity, scale: wireScale }}
                className="absolute inset-0 space-y-4 p-8"
              >
                <div className="flex items-center justify-between rounded-xl border border-dashed border-foreground/20 px-4 py-3">
                  <div className="h-2.5 w-16 rounded-full bg-foreground/15" />
                  <div className="flex gap-2">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="h-2.5 w-10 rounded-full bg-foreground/10" />
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-dashed border-foreground/20 p-6">
                  <div className="mx-auto h-4 w-2/3 rounded-full bg-foreground/15" />
                  <div className="mx-auto mt-3 h-2.5 w-1/2 rounded-full bg-foreground/10" />
                  <div className="mx-auto mt-5 h-8 w-32 rounded-full border border-dashed border-foreground/25" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="h-24 rounded-xl border border-dashed border-foreground/20" />
                  ))}
                </div>
              </motion.div>

              {/* Layer: final designed page */}
              <motion.div
                style={{ opacity: finalOpacity, scale: finalScale, filter: finalBlur }}
                className="absolute inset-0 space-y-5 p-8"
              >
                <div className="glass flex items-center justify-between rounded-full px-5 py-2.5">
                  <div className="text-[11px] font-semibold">Clínica Aura</div>
                  <div className="flex gap-4 text-[9px] text-muted-foreground">
                    <span>Servicios</span>
                    <span>Equipo</span>
                    <span>Citas</span>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-xl font-semibold tracking-tight sm:text-2xl">
                    Tu sonrisa, en las <span className="text-gradient">mejores manos</span>
                  </p>
                  <p className="mt-2 text-[11px] font-light text-muted-foreground">
                    Reserva tu cita online en menos de un minuto.
                  </p>
                  <div
                    className="mx-auto mt-4 inline-flex rounded-full px-5 py-2 text-[11px] font-medium"
                    style={{ background: "var(--gradient-accent)" }}
                  >
                    Reservar cita
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {["Implantes", "Ortodoncia", "Estética"].map((s) => (
                    <div key={s} className="glass rounded-2xl p-4">
                      <div
                        className="mb-2 size-6 rounded-lg"
                        style={{ background: "var(--gradient-accent-soft)", border: "1px solid oklch(0.66 0.16 262 / 25%)" }}
                      />
                      <p className="text-[10px] font-medium">{s}</p>
                      <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-surface-2" />
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Click ripple */}
              <motion.div
                aria-hidden
                style={{ scale: rippleScale, opacity: rippleOpacity }}
                className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2 rounded-full"
              >
                <div
                  className="size-full rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, oklch(0.66 0.16 262 / 40%), transparent 70%)",
                  }}
                />
              </motion.div>
            </div>

            {/* final glow */}
            <motion.div
              aria-hidden
              style={{ opacity: glowOpacity, background: "var(--gradient-accent)" }}
              className="pointer-events-none absolute inset-0 mix-blend-soft-light"
            />
          </div>

          {/* Giant cursor */}
          <motion.div
            aria-hidden
            style={{ y: cursorY, scale: cursorScale, opacity: cursorOpacity }}
            className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
          >
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" className="drop-shadow-[0_8px_30px_oklch(0.66_0.16_262_/_50%)]">
              <path
                d="M5 3l14 8.5-6.5 1.5L9 19.5 5 3z"
                fill="white"
                stroke="oklch(0.66 0.16 262)"
                strokeWidth="1"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>

          {/* glow under frame */}
          <div
            aria-hidden
            className="absolute -bottom-14 left-1/2 h-28 w-2/3 -translate-x-1/2 rounded-full blur-3xl"
            style={{ background: "var(--gradient-accent)", opacity: 0.1 }}
          />
        </motion.div>

        <CaptionSequence progress={scrollYProgress} />
      </div>
    </div>
  );
}
