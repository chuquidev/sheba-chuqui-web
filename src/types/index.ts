import type { LucideIcon } from "lucide-react";

export type ServiceCategoryId = "electricidad" | "metalicas";

export interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  title: string;
  description: string;
  /** Ruta a una foto real en /public/images. Si no existe, se muestra una ilustración técnica. */
  image?: string;
  items: ServiceItem[];
}

export type ProjectCategory =
  | "Estructuras metálicas"
  | "Instalaciones eléctricas"
  | "Tableros eléctricos"
  | "Montajes y obras";

export type ProjectArtVariant = "truss" | "stairs" | "roof" | "panel" | "conduit" | "assembly";

export interface Project {
  id: string;
  name: string;
  category: ProjectCategory;
  description: string;
  art: ProjectArtVariant;
  /** Fotos reales (rutas en /public/images). */
  images?: { src: string; alt: string; width: number; height: number }[];
  /** true = contenido de demostración. Poner en false (o eliminar) al cargar un proyecto real. */
  isDemo: boolean;
}

export interface Brand {
  name: string;
  /** Ruta al logo oficial (SVG/PNG) en /public/logos/brands. Mientras no exista se muestra el nombre. */
  logo?: { src: string; width: number; height: number };
}

export interface ContactPhone {
  display: string;
  /** Formato internacional sin '+', p. ej. 51950464960 */
  e164: string;
  /** false = pendiente de verificación; no se publica en la web. */
  verified: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}
