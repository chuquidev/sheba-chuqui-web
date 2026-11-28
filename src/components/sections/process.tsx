import { ClipboardList, FileText, HardHat, PackageCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const steps = [
  { icon: ClipboardList, title: "Consulta y visita técnica", text: "Nos cuenta su necesidad y, cuando el trabajo lo requiere, evaluamos el lugar." },
  { icon: FileText, title: "Propuesta y cotización", text: "Le presentamos el alcance, la solución técnica y la cotización del trabajo." },
  { icon: HardHat, title: "Ejecución segura", text: "Fabricamos, instalamos o montamos cuidando la seguridad y la calidad." },
  { icon: PackageCheck, title: "Entrega y soporte", text: "Revisamos el resultado con usted y le damos soporte posterior al trabajo." },
];

export function Process() {
  return (
    <section id="proceso" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Cómo trabajamos" title="Un proceso claro, de la consulta a la entrega">
          Cuatro pasos simples para que usted sepa qué esperar en cada etapa.
        </SectionHeading>
        <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <span aria-hidden className="absolute left-0 right-0 top-7 hidden border-t border-dashed border-line lg:block" />
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} data-reveal style={{ "--d": `${i * 100}ms` } as React.CSSProperties} className="relative">
              <span className="relative flex size-14 items-center justify-center rounded-full bg-navy text-cyan ring-8 ring-white">
                <Icon size={24} strokeWidth={1.6} aria-hidden />
              </span>
              <p className="mt-5 font-mono text-xs text-brand">Paso 0{i + 1}</p>
              <h3 className="mt-1 text-lg font-bold text-navy">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
