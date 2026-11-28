import { whatsappUrl } from "@/data/site";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp (se abre en una pestaña nueva)"
      className="group fixed bottom-5 left-5 z-40 inline-flex h-[3.75rem] items-center gap-2.5 rounded-full border border-line bg-white px-4 text-[#128C4B] shadow-[0_8px_24px_-6px_rgb(15_42_62/0.35)] transition-colors duration-200 hover:border-[#128C4B] hover:bg-[#128C4B] hover:text-white sm:bottom-6 sm:left-6 sm:pr-5"
    >
      <WhatsAppIcon className="size-9 shrink-0" />
      <span className="font-semibold text-navy transition-colors group-hover:text-white max-sm:sr-only">WhatsApp</span>
    </a>
  );
}
