"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import type { ServiceCategoryId } from "@/types";

export const QUOTE_SERVICE_EVENT = "quote:service";

interface QuoteLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick"> {
  service: ServiceCategoryId;
  children: ReactNode;
}

/**
 * Enlace a #contacto que además preselecciona el tipo de servicio en el formulario.
 * Sin JavaScript funciona igual como ancla normal.
 */
export function QuoteLink({ service, children, ...props }: QuoteLinkProps) {
  return (
    <a
      href="#contacto"
      onClick={() => window.dispatchEvent(new CustomEvent(QUOTE_SERVICE_EVENT, { detail: service }))}
      {...props}
    >
      {children}
    </a>
  );
}
