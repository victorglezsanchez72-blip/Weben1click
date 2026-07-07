import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useServerFn } from "@tanstack/react-start";
import { submitLead } from "@/lib/leads.functions";

type Field = "business_name" | "business_type" | "contact_name" | "contact_phone" | "contact_email";

const STEPS: { key: Field; label: string; placeholder: string; type?: string; hint?: string }[] = [
  { key: "business_name", label: "¿Cómo se llama tu negocio?", placeholder: "Ej. Casa Olivo", hint: "El nombre público con el que te conocen." },
  { key: "business_type", label: "¿Qué tipo de negocio es?", placeholder: "Ej. Restaurante, Clínica, Peluquería…", hint: "Cuéntanoslo en una o dos palabras." },
  { key: "contact_name", label: "¿Con quién hablamos?", placeholder: "Tu nombre completo", hint: "Nos gusta llamar a la gente por su nombre." },
  { key: "contact_phone", label: "¿A qué teléfono te llamamos?", placeholder: "+34 600 000 000", type: "tel", hint: "Solo lo usamos para esta conversación." },
  { key: "contact_email", label: "¿Y tu correo electrónico?", placeholder: "tu@correo.com", type: "email", hint: "Te enviaremos la propuesta aquí." },
];

const empty = { business_name: "", business_type: "", contact_name: "", contact_phone: "", contact_email: "" };

export function BudgetModal() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [values, setValues] = useState(empty);
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const submit = useServerFn(submitLead);

  useEffect(() => {
    const handler = () => {
      setOpen(true);
      setStep(0);
      setValues(empty);
      setStatus("idle");
      setError(null);
    };
    window.addEventListener("open-budget-modal", handler);
    return () => window.removeEventListener("open-budget-modal", handler);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;
  const value = values[current.key];

  function validate(): string | null {
    const v = value.trim();
    if (!v) return "Este campo es obligatorio";
    if (current.key === "contact_email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) return "Email no válido";
    if (current.key === "contact_phone" && v.replace(/\D/g, "").length < 6) return "Teléfono no válido";
    return null;
  }

  async function next() {
    const err = validate();
    if (err) { setError(err); return; }
    setError(null);
    if (!isLast) { setStep(step + 1); return; }
    setStatus("submitting");
    try {
      await submit({ data: values });
      setStatus("done");
    } catch (e) {
      console.error(e);
      setStatus("error");
    }
  }

  function back() {
    setError(null);
    if (step > 0) setStep(step - 1);
  }

  const progress = ((step + (status === "done" ? 1 : 0)) / STEPS.length) * 100;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-xl"
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Solicitar presupuesto"
            className="glass relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-white/10 p-8 shadow-2xl sm:p-10"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 220, damping: 24 }}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition hover:bg-white/5 hover:text-foreground"
              aria-label="Cerrar"
            >
              ✕
            </button>

            {/* progress bar */}
            <div className="mb-8 h-[2px] w-full overflow-hidden rounded-full bg-white/5">
              <motion.div
                className="h-full"
                style={{ background: "var(--gradient-accent)" }}
                initial={false}
                animate={{ width: `${progress}%` }}
                transition={{ type: "spring", stiffness: 120, damping: 22 }}
              />
            </div>

            {status === "done" ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-6 text-center"
              >
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full" style={{ background: "var(--gradient-accent)" }}>
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="black" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <h3 className="text-[clamp(1.6rem,3vw,2rem)] font-semibold tracking-tight">Solicitud enviada</h3>
                <p className="mt-3 text-[15px] text-muted-foreground">
                  Gracias, {values.contact_name.split(" ")[0]}. Te contactaremos muy pronto.
                </p>
                <button onClick={() => setOpen(false)} className="btn-primary mt-8 !px-8">Cerrar</button>
              </motion.div>
            ) : status === "error" ? (
              <div className="py-6 text-center">
                <h3 className="text-xl font-semibold">Algo ha fallado</h3>
                <p className="mt-3 text-sm text-muted-foreground">Vuelve a intentarlo en unos segundos.</p>
                <button onClick={() => setStatus("idle")} className="btn-primary mt-6">Reintentar</button>
              </div>
            ) : (
              <>
                <p className="text-[12px] uppercase tracking-[0.2em] text-muted-foreground">
                  Paso {step + 1} de {STEPS.length}
                </p>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.key}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    <h3 className="mt-3 text-[clamp(1.5rem,3vw,1.9rem)] font-semibold leading-tight tracking-tight">
                      {current.label}
                    </h3>
                    {current.hint && (
                      <p className="mt-2 text-[14px] font-light text-muted-foreground">{current.hint}</p>
                    )}
                    <input
                      autoFocus
                      type={current.type ?? "text"}
                      value={value}
                      placeholder={current.placeholder}
                      onChange={(e) => setValues({ ...values, [current.key]: e.target.value })}
                      onKeyDown={(e) => { if (e.key === "Enter") next(); }}
                      className="mt-8 w-full border-b border-white/15 bg-transparent pb-3 text-[20px] font-light text-foreground placeholder:text-muted-foreground/50 outline-none transition-colors focus:border-white/60"
                    />
                    {error && <p className="mt-3 text-[13px] text-red-400">{error}</p>}
                  </motion.div>
                </AnimatePresence>

                <div className="mt-10 flex items-center justify-between">
                  <button
                    onClick={back}
                    disabled={step === 0}
                    className="text-[13px] text-muted-foreground transition-colors hover:text-foreground disabled:opacity-30"
                  >
                    ← Atrás
                  </button>
                  <button
                    onClick={next}
                    disabled={status === "submitting"}
                    className="btn-primary !px-7 disabled:opacity-60"
                  >
                    {status === "submitting" ? "Enviando…" : isLast ? "Finalizar" : "Continuar →"}
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function openBudgetModal() {
  window.dispatchEvent(new Event("open-budget-modal"));
}
