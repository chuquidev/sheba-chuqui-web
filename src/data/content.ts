import { ClipboardCheck, HardHat, Handshake, Lightbulb, ShieldCheck, Users } from "lucide-react";
import type { Brand, Project } from "@/types";

/* ------------------------------------------------------------------ */
/* NOSOTROS                                                            */
/* TEXTOS PROPUESTOS: validar y aprobar por la gerencia antes de       */
/* considerarlos declaraciones oficiales.                              */
/* ------------------------------------------------------------------ */
export const about = {
  lead: "Somos una empresa peruana dedicada a obras de ingeniería, arquitectura y construcción, comprometida con brindar servicios seguros y profesionales a sus clientes.",
  body: "Nuestra propuesta se basa en soluciones técnicas para proyectos de ingeniería, instalaciones eléctricas, instrumentación y construcciones metálicas, desde Chiclayo para empresas privadas, instituciones públicas, industrias, constructoras y clientes particulares.",
  mission:
    "Brindar soluciones de ingeniería, instalaciones eléctricas y construcciones metálicas seguras, técnicas y confiables, atendiendo con responsabilidad las necesidades de cada cliente.",
  vision:
    "Ser una empresa reconocida en la región por la calidad técnica y la seriedad de sus servicios de ingeniería y construcción.",
  values: ["Seguridad", "Responsabilidad", "Profesionalismo", "Compromiso con el cliente", "Calidad técnica"],
};

/* ------------------------------------------------------------------ */
/* ¿POR QUÉ ELEGIRNOS? (sin cifras ni certificaciones no verificadas) */
/* ------------------------------------------------------------------ */
export const reasons = [
  {
    icon: ClipboardCheck,
    title: "Compromiso con la calidad",
    text: "Cada trabajo se planifica y ejecuta con criterio técnico, cuidando los detalles que garantizan un resultado duradero.",
  },
  {
    icon: Lightbulb,
    title: "Soluciones técnicas",
    text: "Analizamos el requerimiento y proponemos la alternativa más adecuada para su proyecto, sea eléctrico o estructural.",
  },
  {
    icon: ShieldCheck,
    title: "Seguridad en los trabajos",
    text: "Priorizamos la integridad de las personas y de las instalaciones en cada etapa de la obra.",
  },
  {
    icon: Users,
    title: "Atención personalizada",
    text: "Un trato directo, con comunicación clara desde la primera consulta hasta la entrega.",
  },
  {
    icon: Handshake,
    title: "Enfoque en el cliente",
    text: "Entendemos que cada empresa y cada obra tienen necesidades distintas, y nos adaptamos a ellas.",
  },
  {
    icon: HardHat,
    title: "Profesionalismo",
    text: "Una sola empresa para ingeniería eléctrica y construcciones metálicas, con responsabilidad de principio a fin.",
  },
];

/* ------------------------------------------------------------------ */
/* PROYECTOS — CONTENIDO DEMOSTRATIVO                                  */
/* No son trabajos reales de la empresa. Reemplazar por proyectos y    */
/* fotografías reales; con `isDemo: false` desaparece la etiqueta.     */
/* ------------------------------------------------------------------ */
export const projects: Project[] = [
  {
    id: "demo-estructura",
    images: [{ src: "/images/p1-estructura.jpg", alt: "Estructura metálica de una nave industrial con cerchas y columnas de acero", width: 1200, height: 896 }],
    name: "Estructura metálica industrial",
    category: "Estructuras metálicas",
    description: "Ejemplo de ficha: fabricación y montaje de estructura de acero para nave o taller.",
    art: "truss",
    isDemo: false,
  },
  {
    id: "demo-escalera",
    images: [{ src: "/images/p2-escalera.jpg", alt: "Escalera metálica industrial con barandas y plataforma de acceso", width: 1200, height: 896 }],
    name: "Escalera y pasarela metálica",
    category: "Estructuras metálicas",
    description: "Ejemplo de ficha: escaleras y plataformas de acceso en estructura metálica.",
    art: "stairs",
    isDemo: false,
  },
  {
    id: "demo-techo",
    images: [{ src: "/images/p3-cobertura.jpg", alt: "Cobertura metálica sobre estructura de acero vista desde abajo", width: 1200, height: 896 }],
    name: "Cobertura metálica",
    category: "Montajes y obras",
    description: "Ejemplo de ficha: montaje de techos y coberturas metálicas empernadas.",
    art: "roof",
    isDemo: false,
  },
  {
    id: "demo-tablero",
    images: [{ src: "/images/p4-tablero.jpg", alt: "Tablero de control eléctrico industrial instalado en pared", width: 1200, height: 896 }],
    name: "Tablero de control y fuerza",
    category: "Tableros eléctricos",
    description: "Ejemplo de ficha: elaboración de tablero eléctrico para control de motores.",
    art: "panel",
    isDemo: false,
  },
  {
    id: "demo-canalizacion",
    images: [{ src: "/images/p5-instalacion.jpg", alt: "Instalación eléctrica industrial con bandejas portacables y tuberías conduit", width: 1200, height: 896 }],
    name: "Instalación eléctrica industrial",
    category: "Instalaciones eléctricas",
    description: "Ejemplo de ficha: canalizaciones y cableado en planta industrial.",
    art: "conduit",
    isDemo: false,
  },
  {
    id: "demo-montaje",
    images: [{ src: "/images/p6-montaje.jpg", alt: "Cuadrilla de operarios ajustando pernos en el montaje de una estructura metálica", width: 1200, height: 896 }],
    name: "Montaje de estructuras empernadas",
    category: "Montajes y obras",
    description: "Ejemplo de ficha: montaje y desmontaje de estructuras metálicas empernadas.",
    art: "assembly",
    isDemo: false,
  },
];

/* ------------------------------------------------------------------ */
/* MARCAS                                                              */
/* Agregar el logo OFICIAL en /public/logos/brands y completar `logo`. */
/* Mientras tanto se muestra solo el nombre en tipografía neutra.      */
/* ------------------------------------------------------------------ */
export const brands: Brand[] = [
  "Schneider Electric",
  "Siemens",
  "ABB",
  "WEG",
  "3M",
  "BTicino",
  "Legrand",
  "Migueles Cables",
  "Indeco",
  "Pavco",
  "Philips",
  "YORK",
  "Pedrollo",
].map((name) => ({ name }));
