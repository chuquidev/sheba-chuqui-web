"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { buttonClasses } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { QUOTE_SERVICE_EVENT } from "@/components/ui/quote-link";
import { Turnstile, TURNSTILE_SITE_KEY } from "@/components/forms/turnstile";
import { serviceOptions } from "@/data/services";
import { whatsappUrl } from "@/data/site";
import { contactSchema } from "@/lib/validation";
import { cn } from "@/lib/cn";

interface FormValues {
  nombre: string;
  empresa: string;
  telefono: string;
  correo: string;
  servicio: "electricidad" | "metalicas" | "otro" | "";
  mensaje: string;
  consentimiento: boolean;
  website: string;
}

type Status = { kind: "idle" } | { kind: "success" } | { kind: "error"; message: string };

const inputBase =
  "w-full rounded-md border bg-white px-4 py-3 text-base text-ink placeholder:text-muted/60 transition-colors focus:border-brand focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-brand/30";

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [turnstileToken, setTurnstileToken] = useState<string | undefined>();
  const [resetSignal, setResetSignal] = useState(0);
  // Momento en que se montó el formulario (anti-bots: los envíos instantáneos se descartan en el servidor).
  const [startedAt] = useState(() => Date.now());

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    // El esquema Zod (compartido con el servidor) valida la entrada; el cast solo ajusta el valor inicial "" del <select>.
    resolver: zodResolver(contactSchema) as unknown as Resolver<FormValues>,
    defaultValues: { nombre: "", empresa: "", telefono: "", correo: "", servicio: "", mensaje: "", consentimiento: false, website: "" },
    mode: "onTouched",
  });

  useEffect(() => {
    const onService = (e: Event) => {
      const value = (e as CustomEvent<string>).detail;
      if (value === "electricidad" || value === "metalicas") setValue("servicio", value, { shouldValidate: true });
    };
    window.addEventListener(QUOTE_SERVICE_EVENT, onService);
    return () => window.removeEventListener(QUOTE_SERVICE_EVENT, onService);
  }, [setValue]);

  const onToken = useCallback((t: string | undefined) => setTurnstileToken(t), []);

  const onSubmit = handleSubmit(async (values) => {
    setStatus({ kind: "idle" });
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setStatus({ kind: "error", message: "Confirme la verificación de seguridad antes de enviar." });
      return;
    }
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, startedAt, turnstileToken }),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok: true }
        | { ok: false; message: string; fieldErrors?: Record<string, string> }
        | null;

      if (res.ok && data?.ok) {
        setStatus({ kind: "success" });
        reset();
        return;
      }

      if (data && !data.ok && data.fieldErrors) {
        for (const [field, message] of Object.entries(data.fieldErrors)) {
          if (field in values) setError(field as keyof FormValues, { message });
        }
      }
      setStatus({ kind: "error", message: data && !data.ok ? data.message : "No pudimos enviar su solicitud. Inténtelo nuevamente." });
    } catch {
      setStatus({ kind: "error", message: "Sin conexión con el servidor. Revise su internet o contáctenos por WhatsApp." });
    } finally {
      setResetSignal((n) => n + 1);
      setTurnstileToken(undefined);
    }
  });

  if (status.kind === "success") {
    return (
      <div role="status" className="mt-6 rounded-lg border border-brand/30 bg-white p-6 text-center">
        <CircleCheck className="mx-auto text-brand" size={44} aria-hidden />
        <h4 className="mt-3 font-display text-xl font-extrabold text-navy">¡Solicitud enviada!</h4>
        <p className="mt-2 text-sm text-muted">Recibimos sus datos. Nos pondremos en contacto con usted a la brevedad.</p>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className={buttonClasses("ghost", "mt-5")}>
          Enviar otra solicitud
        </button>
      </div>
    );
  }

  const field = (name: keyof FormValues) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const fieldError = (name: keyof FormValues) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-1.5 text-sm font-medium text-[#B4232C]">
        {errors[name]?.message}
      </p>
    ) : null;

  const border = (name: keyof FormValues) => (errors[name] ? "border-[#B4232C]" : "border-line");

  return (
    <form onSubmit={onSubmit} noValidate className="mt-6 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nombre" className="mb-1.5 block text-sm font-semibold text-navy">
            Nombre *
          </label>
          <input id="nombre" type="text" autoComplete="name" className={cn(inputBase, border("nombre"))} {...field("nombre")} {...register("nombre")} />
          {fieldError("nombre")}
        </div>
        <div>
          <label htmlFor="empresa" className="mb-1.5 block text-sm font-semibold text-navy">
            Empresa
          </label>
          <input id="empresa" type="text" autoComplete="organization" className={cn(inputBase, border("empresa"))} {...field("empresa")} {...register("empresa")} />
          {fieldError("empresa")}
        </div>
        <div>
          <label htmlFor="telefono" className="mb-1.5 block text-sm font-semibold text-navy">
            Teléfono *
          </label>
          <input id="telefono" type="tel" inputMode="tel" autoComplete="tel" className={cn(inputBase, border("telefono"))} {...field("telefono")} {...register("telefono")} />
          {fieldError("telefono")}
        </div>
        <div>
          <label htmlFor="correo" className="mb-1.5 block text-sm font-semibold text-navy">
            Correo electrónico *
          </label>
          <input id="correo" type="email" inputMode="email" autoComplete="email" className={cn(inputBase, border("correo"))} {...field("correo")} {...register("correo")} />
          {fieldError("correo")}
        </div>
      </div>

      <div>
        <label htmlFor="servicio" className="mb-1.5 block text-sm font-semibold text-navy">
          Tipo de servicio *
        </label>
        <select id="servicio" className={cn(inputBase, border("servicio"))} {...field("servicio")} {...register("servicio")}>
          <option value="">Seleccione una opción</option>
          {serviceOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        {fieldError("servicio")}
      </div>

      <div>
        <label htmlFor="mensaje" className="mb-1.5 block text-sm font-semibold text-navy">
          Descripción del proyecto *
        </label>
        <textarea
          id="mensaje"
          rows={5}
          placeholder="Cuéntenos qué necesita: tipo de trabajo, ubicación, plazos aproximados…"
          className={cn(inputBase, "resize-y", border("mensaje"))}
          {...field("mensaje")}
          {...register("mensaje")}
        />
        {fieldError("mensaje")}
      </div>

      {/* Honeypot: oculto para personas y lectores de pantalla */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">No completar este campo</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-muted">
          <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-[#087FA5]" {...field("consentimiento")} {...register("consentimiento")} />
          <span>
            Acepto que GRUPO SHEBA-CHUQUI SAC use mis datos para atender mi solicitud, según la{" "}
            <Link href="/politica-de-privacidad" className="font-semibold text-brand underline" target="_blank">
              política de privacidad
            </Link>
            . *
          </span>
        </label>
        {fieldError("consentimiento")}
      </div>

      <Turnstile onToken={onToken} resetSignal={resetSignal} />

      {status.kind === "error" && (
        <div role="alert" className="flex gap-3 rounded-md border border-[#B4232C]/30 bg-[#B4232C]/5 p-4 text-sm text-[#7d1a21]">
          <CircleAlert size={20} className="mt-0.5 shrink-0" aria-hidden />
          <div>
            <p className="font-semibold">{status.message}</p>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 font-semibold underline">
              <WhatsAppIcon className="size-4" /> Escribir por WhatsApp
            </a>
          </div>
        </div>
      )}

      <button type="submit" disabled={isSubmitting} className={buttonClasses("primary", "w-full disabled:opacity-70")}>
        {isSubmitting ? (
          <>
            <LoaderCircle size={18} className="animate-spin" aria-hidden /> Enviando…
          </>
        ) : (
          <>
            <Send size={18} aria-hidden /> Enviar solicitud
          </>
        )}
      </button>
    </form>
  );
}
