import type { ContactData } from "@/lib/validation";
import { serviceOptions } from "@/data/services";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

export class MailerNotConfiguredError extends Error {
  constructor() {
    super("El servicio de correo no está configurado (RESEND_API_KEY / CONTACT_FROM_EMAIL).");
    this.name = "MailerNotConfiguredError";
  }
}

/** Envía la solicitud por la API REST de Resend (sin SDK, sin dependencias extra). */
export async function sendQuoteEmail(data: ContactData, origen: "formulario" | "chat" = "formulario"): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !from || !to) throw new MailerNotConfiguredError();

  const servicio = serviceOptions.find((o) => o.value === data.servicio)?.label ?? data.servicio;
  const rows: [string, string][] = [
    ["Nombre", data.nombre],
    ["Empresa", data.empresa || "—"],
    ["Teléfono", data.telefono],
    ["Correo", data.correo],
    ["Servicio", servicio],
  ];

  const html = `
    <div style="font-family:Arial,sans-serif;color:#183B55;max-width:600px">
      <h2 style="margin:0 0 12px">Nueva solicitud de cotización (${origen})</h2>
      <table style="border-collapse:collapse;width:100%">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:6px 12px 6px 0;font-weight:bold;vertical-align:top">${k}</td><td style="padding:6px 0">${escapeHtml(v)}</td></tr>`,
          )
          .join("")}
      </table>
      <h3 style="margin:16px 0 6px">Descripción del proyecto</h3>
      <p style="white-space:pre-wrap;margin:0">${escapeHtml(data.mensaje)}</p>
    </div>`;

  const text = [
    `Nueva solicitud de cotización (${origen})`,
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Descripción del proyecto:",
    data.mensaje,
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      reply_to: data.correo,
      subject: `Cotización web (${origen}) — ${data.nombre}${data.empresa ? ` (${data.empresa})` : ""}`,
      html,
      text,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!res.ok) {
    throw new Error(`Resend respondió ${res.status}`);
  }
}

/** Verifica el token de Cloudflare Turnstile (solo si está configurado). */
export async function verifyTurnstile(token: string | undefined, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // Turnstile no habilitado
  if (!token) return false;

  const body = new URLSearchParams({ secret, response: token, remoteip: ip });
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body,
    signal: AbortSignal.timeout(8_000),
  });
  if (!res.ok) return false;
  const json = (await res.json()) as { success?: boolean };
  return json.success === true;
}
