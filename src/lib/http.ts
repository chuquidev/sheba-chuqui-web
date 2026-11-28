import { NextResponse, type NextRequest } from "next/server";

export type ApiResponse =
  | { ok: true }
  | { ok: false; code: string; message: string; fieldErrors?: Record<string, string> };

export const json = (body: ApiResponse, status = 200, headers?: HeadersInit) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

export function getClientIp(req: NextRequest): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

/** Rechaza envíos cross-site: el Origin debe coincidir con el host de la petición. */
export function isSameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}
