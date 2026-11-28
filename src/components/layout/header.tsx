"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems } from "@/data/site";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { useActiveSection } from "@/hooks/use-active-section";

const SECTION_IDS = navItems.map((n) => n.href.slice(1));

export function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#inicio" className="shrink-0" aria-label="GRUPO SHEBA-CHUQUI SAC — ir al inicio">
          <Image
            src="/logos/logo-color.png"
            alt="GRUPO SHEBA-CHUQUI — Ingeniería, proyectos, servicios generales"
            width={452}
            height={93}
            priority
            className="h-10 w-auto sm:h-11"
          />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative rounded-md px-3.5 py-2 text-[0.92rem] font-semibold transition-colors",
                      isActive ? "text-brand" : "text-navy hover:text-brand",
                    )}
                  >
                    {item.label}
                    <span
                      className={cn(
                        "absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left bg-cyan transition-transform duration-300",
                        isActive ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a href="#contacto" className={buttonClasses("primary", "min-h-11 px-5 max-sm:hidden")}>
            Solicitar cotización
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-md border border-line text-navy lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
      </div>

      <div
        id="menu-movil"
        hidden={!open}
        className="border-t border-line bg-white shadow-soft lg:hidden"
      >
        <nav aria-label="Móvil" className="mx-auto max-w-7xl px-5 py-3 sm:px-8">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === item.href.slice(1) ? "true" : undefined}
                  className={cn(
                    "flex min-h-12 items-center border-b border-line/70 text-base font-semibold",
                    active === item.href.slice(1) ? "text-brand" : "text-navy",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contacto" onClick={() => setOpen(false)} className={buttonClasses("primary", "my-4 w-full")}>
            Solicitar cotización
          </a>
        </nav>
      </div>
    </header>
  );
}
