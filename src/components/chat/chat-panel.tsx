"use client";

import { ArrowRight, Bot, Phone, Send, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { QUOTE_SERVICE_EVENT } from "@/components/ui/quote-link";
import { serviceCategories } from "@/data/services";
import { publishedPhones, whatsappUrl } from "@/data/site";
import { cn } from "@/lib/cn";

type StepId = "servicio" | "necesidad" | "cliente" | "plazo" | "detalle" | "nombre" | "telefono" | "correo" | "consent" | "fin";

interface Answers {
  servicio?: string;
  necesidad?: string;
  cliente?: string;
  plazo?: string;
  detalle?: string;
  nombre?: string;
  telefono?: string;
  correo?: string;
}

interface Message {
  from: "bot" | "user";
  text: string;
}

const CLIENTES = ["Empresa privada", "Institución pública", "Constructora", "Cliente particular"];
const PLAZOS = ["Urgente (esta semana)", "Este mes", "Solo estoy evaluando"];
const OMITIR = "Prefiero no detallar";
const ACEPTO = "Acepto y enviar";
const RECHAZO = "No, prefiero WhatsApp";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+()\d\s-]{7,20}$/;

function questionFor(step: StepId, a: Answers): { text: string; options?: string[] } {
  switch (step) {
    case "servicio":
      return { text: "¡Hola! Soy el asistente virtual de GRUPO SHEBA-CHUQUI. Le haré unas preguntas rápidas para orientar su cotización. ¿Qué tipo de servicio necesita?", options: [...serviceCategories.map((c) => c.title), "Otro / No estoy seguro"] };
    case "necesidad": {
      const cat = serviceCategories.find((c) => c.title === a.servicio);
      return { text: "Perfecto. ¿Qué trabajo necesita exactamente?", options: [...(cat?.items.map((i) => i.title) ?? []), "Otro"] };
    }
    case "cliente":
      return { text: "¿Para qué tipo de cliente es el proyecto?", options: CLIENTES };
    case "plazo":
      return { text: "¿En qué plazo lo necesita?", options: PLAZOS };
    case "detalle":
      return { text: "Cuéntenos brevemente su proyecto: ubicación, medidas o cualquier detalle útil.", options: [OMITIR] };
    case "nombre":
      return { text: "Casi listo. ¿Cuál es su nombre?" };
    case "telefono":
      return { text: `Gracias, ${a.nombre}. ¿A qué número podemos contactarlo?` };
    case "correo":
      return { text: "¿Cuál es su correo electrónico? Ahí podremos enviarle la cotización." };
    case "consent":
      return { text: "Para enviar su solicitud al equipo, ¿acepta que GRUPO SHEBA-CHUQUI use sus datos para atenderla, según nuestra política de privacidad?", options: [ACEPTO, RECHAZO] };
    case "fin":
      return { text: "¡Listo! Con estos datos nuestro equipo puede atenderlo mejor. Elija cómo continuar:" };
  }
}

const ORDER: StepId[] = ["servicio", "necesidad", "cliente", "plazo", "detalle", "nombre", "telefono", "correo", "consent", "fin"];

function buildWhatsAppMessage(a: Answers): string {
  const parts = [
    `Hola, soy ${a.nombre}. Quisiera una cotización.`,
    `Servicio: ${a.servicio}${a.necesidad && a.necesidad !== "Otro" ? ` — ${a.necesidad}` : ""}.`,
    `Tipo de cliente: ${a.cliente}.`,
    `Plazo: ${a.plazo}.`,
    a.detalle && a.detalle !== OMITIR ? `Detalle: ${a.detalle}` : "",
    `Mi teléfono: ${a.telefono}.`,
    a.correo ? `Mi correo: ${a.correo}.` : "",
  ];
  return parts.filter(Boolean).join("\n");
}

export default function ChatPanel({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<StepId>("servicio");
  const [answers, setAnswers] = useState<Answers>({});
  const [messages, setMessages] = useState<Message[]>([{ from: "bot", text: questionFor("servicio", {}).text }]);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [typing, setTyping] = useState(false);
  const [sent, setSent] = useState<boolean | null>(null);
  const [startedAt] = useState(() => Date.now());
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, typing]);

  useEffect(() => {
    if (!typing) inputRef.current?.focus();
  }, [step, typing]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const advance = (key: keyof Answers | null, value: string) => {
    const next: Answers = key ? { ...answers, [key]: value } : answers;
    setAnswers(next);
    setMessages((m) => [...m, { from: "user", text: value }]);
    setError("");
    setInput("");

    const nextStep = ORDER[ORDER.indexOf(step) + 1] ?? "fin";
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setStep(nextStep);
      setMessages((m) => [...m, { from: "bot", text: questionFor(nextStep, next).text }]);
    }, 450);
  };

  const botSay = (text: string, nextStep: StepId) => {
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setStep(nextStep);
      setMessages((m) => [...m, { from: "bot", text }]);
    }, 450);
  };

  const submitLead = async (userText: string) => {
    setMessages((m) => [...m, { from: "user", text: userText }]);
    setTyping(true);
    const cat = serviceCategories.find((c) => c.title === answers.servicio);
    const mensaje = [
      `Solicitud desde el asistente de cotización.`,
      `Servicio: ${answers.servicio}${answers.necesidad && answers.necesidad !== "Otro" ? ` — ${answers.necesidad}` : ""}`,
      `Tipo de cliente: ${answers.cliente}`,
      `Plazo: ${answers.plazo}`,
      `Detalle: ${answers.detalle && answers.detalle !== OMITIR ? answers.detalle : "(sin detalle)"}`,
    ].join("\n");
    let ok = false;
    try {
      const res = await fetch("/api/chat-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: answers.nombre,
          empresa: "",
          telefono: answers.telefono,
          correo: answers.correo,
          servicio: cat?.id ?? "otro",
          mensaje,
          consentimiento: true,
          website: "",
          startedAt,
        }),
      });
      ok = res.ok;
    } catch {
      ok = false;
    }
    setTyping(false);
    setSent(ok);
    botSay(
      ok
        ? "¡Solicitud enviada! Nuestro equipo se pondrá en contacto con usted. Si desea una respuesta más rápida, también puede escribirnos:"
        : "No pudimos enviar su solicitud automáticamente. Por favor use una de estas opciones para contactarnos:",
      "fin",
    );
  };

  const onOption = (o: string) => {
    if (step === "consent") {
      if (o === ACEPTO) return void submitLead(o);
      setMessages((m) => [...m, { from: "user", text: o }]);
      setSent(false);
      return botSay("Entendido, no enviaremos sus datos. Puede contactarnos directamente:", "fin");
    }
    advance(keyFor[step] ?? null, o);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const value = input.trim();
    if (step === "nombre") {
      if (value.length < 2) return setError("Ingrese su nombre.");
      return advance("nombre", value);
    }
    if (step === "telefono") {
      if (!PHONE_RE.test(value) || value.replace(/\D/g, "").length < 7) return setError("Ingrese un teléfono válido (solo números).");
      return advance("telefono", value);
    }
    if (step === "correo") {
      if (!EMAIL_RE.test(value)) return setError("Ingrese un correo válido, por ejemplo nombre@correo.com.");
      return advance("correo", value.toLowerCase());
    }
    if (step === "detalle") {
      if (value.length < 3) return setError("Escriba un breve detalle o elija la opción de abajo.");
      return advance("detalle", value);
    }
  };

  const current = questionFor(step, answers);
  const isText = step === "detalle" || step === "nombre" || step === "telefono" || step === "correo";
  const keyFor: Partial<Record<StepId, keyof Answers>> = { servicio: "servicio", necesidad: "necesidad", cliente: "cliente", plazo: "plazo", detalle: "detalle" };

  const goToForm = () => {
    const cat = serviceCategories.find((c) => c.title === answers.servicio);
    if (cat) window.dispatchEvent(new CustomEvent(QUOTE_SERVICE_EVENT, { detail: cat.id }));
    onClose();
    document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-label="Asistente de cotización"
      className="fixed inset-x-3 bottom-24 z-50 flex max-h-[min(36rem,75dvh)] flex-col overflow-hidden rounded-xl border border-line bg-white shadow-[0_20px_50px_-12px_rgb(15_42_62/0.4)] sm:inset-x-auto sm:right-6 sm:w-[24rem]"
    >
      <header className="flex items-center justify-between gap-3 bg-navy px-4 py-3 text-white">
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-cyan" aria-hidden>
            <Bot size={22} />
          </span>
          <div>
            <p className="font-display text-sm font-bold">Asistente de cotización</p>
            <p className="text-xs text-white/70">GRUPO SHEBA-CHUQUI · Respuestas guiadas</p>
          </div>
        </div>
        <button type="button" onClick={onClose} aria-label="Cerrar chat" className="inline-flex size-9 items-center justify-center rounded-md hover:bg-white/10">
          <X size={18} aria-hidden />
        </button>
      </header>

      <div className="flex-1 space-y-3 overflow-y-auto bg-paper px-4 py-4" aria-live="polite">
        {messages.map((m, i) => (
          <div key={i} className={cn("flex", m.from === "user" ? "justify-end" : "justify-start")}>
            <p
              className={cn(
                "max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                m.from === "user" ? "rounded-br-sm bg-brand text-white" : "rounded-bl-sm border border-line bg-white text-ink",
              )}
            >
              {m.text}
            </p>
          </div>
        ))}
        {typing && (
          <div className="flex justify-start" aria-hidden>
            <p className="rounded-2xl rounded-bl-sm border border-line bg-white px-3.5 py-2.5 text-sm text-muted">Escribiendo…</p>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="border-t border-line bg-white p-3">
        {!typing && step !== "fin" && current.options && (
          <div className="mb-2 flex flex-wrap gap-2">
            {current.options.map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => onOption(o)}
                className="min-h-9 rounded-full border border-brand/40 px-3 text-left text-[0.8rem] font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
              >
                {o}
              </button>
            ))}
          </div>
        )}

        {step === "consent" && !typing && (
          <p className="mb-2 text-xs">
            <a href="/politica-de-privacidad" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand underline">
              Leer política de privacidad
            </a>
          </p>
        )}

        {step === "fin" && !typing ? (
          <div className="grid gap-2">
            <a
              href={whatsappUrl(buildWhatsAppMessage(answers))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#128C4B] px-4 text-sm font-semibold text-white hover:bg-[#0e7a40]"
            >
              <WhatsAppIcon className="size-5" /> {sent ? "Escribir por WhatsApp" : "Enviar por WhatsApp"}
            </a>
            {!sent && (
              <button type="button" onClick={goToForm} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-line px-4 text-sm font-semibold text-navy hover:border-brand hover:text-brand">
                Completar formulario <ArrowRight size={16} aria-hidden />
              </button>
            )}
            {publishedPhones[0] && (
              <a href={`tel:+${publishedPhones[0].e164}`} className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-navy hover:text-brand">
                <Phone size={16} aria-hidden /> Llamar al {publishedPhones[0].display}
              </a>
            )}
          </div>
        ) : (
          isText && (
            <form onSubmit={onSubmit} className="flex gap-2" noValidate>
              <label htmlFor="chat-input" className="sr-only">
                Su respuesta
              </label>
              <input
                id="chat-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={typing}
                inputMode={step === "telefono" ? "tel" : step === "correo" ? "email" : "text"}
                autoComplete={step === "nombre" ? "name" : step === "telefono" ? "tel" : step === "correo" ? "email" : "off"}
                placeholder={step === "telefono" ? "Ej. 950 464 960" : step === "nombre" ? "Su nombre" : step === "correo" ? "nombre@correo.com" : "Escriba aquí…"}
                className="min-w-0 flex-1 rounded-md border border-line px-3 py-2.5 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
              />
              <button type="submit" disabled={typing} aria-label="Enviar respuesta" className="inline-flex size-11 shrink-0 items-center justify-center rounded-md bg-brand text-white hover:bg-brand-dark disabled:opacity-60">
                <Send size={18} aria-hidden />
              </button>
            </form>
          )
        )}
        {error && (
          <p role="alert" className="mt-2 text-xs font-medium text-[#B4232C]">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
