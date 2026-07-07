import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";

const LeadSchema = z.object({
  business_name: z.string().trim().min(1).max(200),
  business_type: z.string().trim().min(1).max(200),
  contact_name: z.string().trim().min(1).max(200),
  contact_phone: z.string().trim().min(3).max(40),
  contact_email: z.string().trim().email().max(200),
});

export type LeadInput = z.infer<typeof LeadSchema>;

const NOTIFY_TO = "victorgonzalezsanch@gmail.com";

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => LeadSchema.parse(data))
  .handler(async ({ data }) => {
    // Check if environment variables are set
    if (!process.env.SUPABASE_URL || !process.env.SUPABASE_PUBLISHABLE_KEY) {
      throw new Error("Faltan variables de entorno de Supabase. Verifica el archivo .env");
    }

    const supabase = createClient(
      process.env.SUPABASE_URL!,
      process.env.SUPABASE_PUBLISHABLE_KEY!,
      { auth: { persistSession: false, autoRefreshToken: false } },
    );

    const { data: inserted, error } = await supabase
      .from("leads")
      .insert(data)
      .select("id")
      .single();

    if (error) {
      console.error("[submitLead] Supabase error:", error);
      console.error("[submitLead] Error details:", JSON.stringify(error, null, 2));
      
      // More specific error messages
      if (error.code === '42P01') {
        throw new Error("La tabla 'leads' no existe en Supabase. Ve al dashboard de Supabase > SQL Editor y ejecuta el archivo de migración en supabase/migrations/");
      } else if (error.code === '42501') {
        throw new Error("Error de permisos. Verifica las políticas RLS en Supabase.");
      } else {
        throw new Error(`Error al guardar: ${error.message || 'Error desconocido'}`);
      }
    }

    // Email sending is optional - if not configured, data is still saved
    let emailSent = false;
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error: enqueueError } = await (supabaseAdmin.rpc as unknown as (fn: string, args: unknown) => Promise<{ error: { message: string } | null }>)("enqueue_email", {
        queue_name: "transactional_emails",
        payload: {
          to: NOTIFY_TO,
          subject: `Nueva solicitud de presupuesto — ${data.business_name}`,
          html: renderHtml(data),
          text: renderText(data),
          template_name: "new_lead",
        },
      });
      if (!enqueueError) emailSent = true;
      else console.warn("[submitLead] enqueue_email not available:", enqueueError.message);
    } catch (e) {
      console.warn("[submitLead] email queue not set up yet - data saved but email not sent", e);
    }

    if (emailSent) {
      await supabase.from("leads").update({ email_sent: true }).eq("id", inserted.id);
    }

    return { ok: true as const, id: inserted.id, emailSent };
  });

function renderText(d: LeadInput) {
  return [
    "Nueva solicitud de presupuesto",
    "",
    `Negocio: ${d.business_name}`,
    `Tipo: ${d.business_type}`,
    `Persona de contacto: ${d.contact_name}`,
    `Teléfono: ${d.contact_phone}`,
    `Email: ${d.contact_email}`,
  ].join("\n");
}

function renderHtml(d: LeadInput) {
  const row = (k: string, v: string) =>
    `<tr><td style="padding:8px 12px;color:#666;font-family:system-ui,sans-serif;font-size:14px">${k}</td><td style="padding:8px 12px;color:#111;font-family:system-ui,sans-serif;font-size:14px"><strong>${escapeHtml(v)}</strong></td></tr>`;
  return `<!doctype html><html><body style="background:#f6f6f7;padding:32px;font-family:system-ui,sans-serif">
    <div style="max-width:560px;margin:0 auto;background:#fff;border-radius:16px;padding:28px 24px;box-shadow:0 1px 3px rgba(0,0,0,.06)">
      <h2 style="margin:0 0 8px;color:#111">Nueva solicitud de presupuesto</h2>
      <p style="margin:0 0 20px;color:#666">Recibida desde WebEn1Click</p>
      <table style="width:100%;border-collapse:collapse;background:#fafafa;border-radius:12px;overflow:hidden">
        ${row("Negocio", d.business_name)}
        ${row("Tipo", d.business_type)}
        ${row("Contacto", d.contact_name)}
        ${row("Teléfono", d.contact_phone)}
        ${row("Email", d.contact_email)}
      </table>
    </div></body></html>`;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
}
