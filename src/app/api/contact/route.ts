import { NextResponse, type NextRequest } from "next/server";
import { contactSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { getClientIp, isSameOrigin, json } from "@/lib/http";
import { MailerNotConfiguredError, sendQuoteEmail, verifyTurnstile } from "@/lib/mailer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MIN_FILL_MS = 3000; // un humano tarda más de 3 s en llenar el formulario
const MAX_BODY_BYTES = 20_000;

export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) {
    return json({ ok: false, code: "forbidden", message: "Solicitud no permitida." }, 403);
  }

  const ip = getClientIp(req);
  const limit = rateLimit(`contact:${ip}`);
  if (!limit.ok) {
    return json(
      { ok: false, code: "rate_limited", message: "Demasiados intentos. Inténtelo nuevamente en unos minutos." },
      429,
      { "Retry-After": String(limit.retryAfterSec) },
    );
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json({ ok: false, code: "too_large", message: "La solicitud es demasiado grande." }, 413);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return json({ ok: false, code: "bad_json", message: "Formato de solicitud inválido." }, 400);
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return json({ ok: false, code: "validation", message: "Revise los datos del formulario.", fieldErrors }, 422);
  }

  const data = parsed.data;

  // Honeypot o envío sospechosamente rápido: respondemos "ok" sin enviar nada (no alertamos al bot).
  const tooFast = typeof data.startedAt === "number" && Date.now() - data.startedAt < MIN_FILL_MS;
  if (data.website || tooFast) {
    return json({ ok: true });
  }

  if (!(await verifyTurnstile(data.turnstileToken, ip))) {
    return json({ ok: false, code: "captcha", message: "No pudimos verificar que eres una persona. Inténtalo de nuevo." }, 400);
  }

  try {
    await sendQuoteEmail(data);
    return json({ ok: true });
  } catch (error) {
    if (error instanceof MailerNotConfiguredError) {
      console.error("[contact]", error.message);
      return json(
        {
          ok: false,
          code: "not_configured",
          message: "El envío por formulario no está disponible por ahora. Escríbanos por WhatsApp o llámenos.",
        },
        503,
      );
    }
    console.error("[contact] error enviando correo:", error);
    return json(
      { ok: false, code: "send_failed", message: "No pudimos enviar su solicitud. Inténtelo de nuevo o contáctenos por WhatsApp." },
      502,
    );
  }
}

export function GET() {
  return new NextResponse(null, { status: 405, headers: { Allow: "POST" } });
}
