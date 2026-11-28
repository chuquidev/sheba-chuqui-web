import type { StaticImageData } from "next/image";

/**
 * FOTOS DEL SITIO
 * 1) Copia tus fotos a /public/images (JPG/WebP, mínimo 1600 px de ancho para el hero).
 * 2) Completa aquí la ruta, el tamaño real (ancho y alto) y el texto alternativo.
 * 3) Mientras un campo sea `undefined`, el sitio muestra la ilustración técnica.
 */
export interface Photo {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export const media: {
  hero?: Photo;
  about?: Photo;
  electricidad?: Photo;
  metalicas?: Photo;
} = {
  hero: { src: "/images/hero.jpg", width: 1376, height: 768, alt: "Soldador trabajando en una estructura metálica dentro de un taller de fabricación" },
  about: { src: "/images/about.jpg", width: 1376, height: 768, alt: "Ingeniero revisando planos junto a una estructura metálica en una nave industrial" },
  electricidad: { src: "/images/electricidad.jpg", width: 1200, height: 896, alt: "Técnico electricista revisando un tablero eléctrico de control" },
  metalicas: { src: "/images/metalicas.jpg", width: 1200, height: 896, alt: "Operarios montando una estructura metálica empernada en obra" },
};

export type { StaticImageData };
