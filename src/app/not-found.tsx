import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-navy px-6 text-center text-white">
      <p className="font-mono text-sm text-cyan">Error 404</p>
      <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">Página no encontrada</h1>
      <p className="mt-4 max-w-md text-white/75">La dirección que buscas no existe o fue movida.</p>
      <Link href="/" className={buttonClasses("primary", "mt-8")}>
        Volver al inicio
      </Link>
    </main>
  );
}
