import { NextResponse, type NextRequest } from "next/server";
import { contactSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { getClientIp, isSameOrigin, json } from "@/lib/http";
import { MailerNotConfiguredError, sendQuoteEmail } from "@/lib/mailer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MIN_FILL_MS = 8000; // una conversación real con el asistente toma bastante más
const MAX_BODY_BYTES = 20_000;

/**
 * Recibe la conversación del asistente de cotización y la envía por correo.
 * Protecciones: mismo origen, rate limit estricto, validación Zod, honeypot y tiempo mínimo.
 * (No usa Turnstile: el chat es un flujo de varios pasos.)
 */
export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) return json({ ok: false, code: "forbidden", message: "Solicitud no permitida." }, 403);

  const limit = rateLimit(`chat:${getClientIp(req)}`, 3);
  if (!limit.ok) {
    return json({ ok: false, code: "rate_limited", message: "Demasiados intentos. Inténtelo más tarde." }, 429, {
      "Retry-After": String(limit.retryAfterSec),
    });
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return json({ ok: false, code: "too_large", message: "La solicitud es demasiado grande." }, 413);

  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return json({ ok: false, code: "bad_json", message: "Formato de solicitud inválido." }, 400);
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0] ?? "form")] ??= issue.message;
    return json({ ok: false, code: "validation", message: "Revise los datos.", fieldErrors }, 422);
  }

  const data = parsed.data;
  const tooFast = typeof data.startedAt === "number" && Date.now() - data.startedAt < MIN_FILL_MS;
  if (data.website || tooFast) return json({ ok: true }); // bots: respuesta "ok" sin enviar

  try {
    await sendQuoteEmail(data, "chat");
    return json({ ok: true });
  } catch (error) {
    if (error instanceof MailerNotConfiguredError) {
      console.error("[chat-lead]", error.message);
      return json({ ok: false, code: "not_configured", message: "Envío automático no disponible." }, 503);
    }
    console.error("[chat-lead] error enviando correo:", error);
    return json({ ok: false, code: "send_failed", message: "No pudimos enviar su solicitud." }, 502);
  }
}

export function GET() {
  return new NextResponse(null, { status: 405, headers: { Allow: "POST" } });
}
