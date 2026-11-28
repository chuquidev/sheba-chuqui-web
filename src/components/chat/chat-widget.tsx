"use client";

import dynamic from "next/dynamic";
import { Bot, X } from "lucide-react";
import { useEffect, useState } from "react";

// El panel se descarga solo cuando el visitante abre el chat (menos JavaScript inicial).
const ChatPanel = dynamic(() => import("@/components/chat/chat-panel"), { ssr: false });

const GREETING =
  "¡Hola! Soy el asistente virtual de GRUPO SHEBA-CHUQUI. Le haré unas preguntas rápidas para orientar su cotización. ¿Qué tipo de servicio necesita?";
const SHOW_AFTER_MS = 2000; // aparece 2 s después de cargar la página
const HIDE_AFTER_MS = 12000; // se cierra solo tras 12 s

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);

  // Muestra el saludo en cada carga de la página y lo oculta solo después de unos segundos.
  useEffect(() => {
    const show = window.setTimeout(() => setTeaser(true), SHOW_AFTER_MS);
    const hide = window.setTimeout(() => setTeaser(false), SHOW_AFTER_MS + HIDE_AFTER_MS);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);

  const openChat = () => {
    setTeaser(false);
    setOpen(true);
  };

  return (
    <>
      {open && <ChatPanel onClose={() => setOpen(false)} />}

      {teaser && !open && (
        <div
          role="status"
          className="fade-up-mount fixed bottom-28 right-5 z-50 flex max-w-[19rem] gap-3 rounded-xl border border-line bg-white p-4 shadow-[0_16px_40px_-12px_rgb(15_42_62/0.35)] sm:right-6"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-navy text-cyan" aria-hidden>
            <Bot size={22} />
          </span>
          <button type="button" onClick={openChat} className="text-left text-sm leading-relaxed text-ink">
            {GREETING}
            <span className="mt-2 block font-semibold text-brand">Responder →</span>
          </button>
          <button
            type="button"
            onClick={() => setTeaser(false)}
            aria-label="Cerrar saludo"
            className="absolute -right-2 -top-2 inline-flex size-7 items-center justify-center rounded-full border border-line bg-white text-navy shadow-soft hover:bg-paper"
          >
            <X size={14} aria-hidden />
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => (open ? setOpen(false) : openChat())}
        aria-expanded={open}
        aria-label={open ? "Cerrar asistente de cotización" : "Abrir asistente de cotización"}
        className="fixed bottom-5 right-5 z-50 inline-flex h-[3.75rem] items-center gap-2.5 rounded-full bg-brand px-5 font-semibold text-white shadow-[0_8px_24px_-6px_rgb(15_42_62/0.45)] transition-colors duration-200 hover:bg-brand-dark sm:bottom-6 sm:right-6"
      >
        {open ? <X size={22} aria-hidden /> : <Bot size={24} aria-hidden />}
        <span className="max-sm:sr-only">{open ? "Cerrar" : "Cotiza por chat"}</span>
      </button>
    </>
  );
}
