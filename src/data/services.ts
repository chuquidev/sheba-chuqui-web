import {
  Cable,
  Construction,
  Cpu,
  Footprints,
  HardHat,
  LayoutPanelTop,
  PaintRoller,
  Plug,
  Ruler,
  Snowflake,
  Warehouse,
  Wrench,
  Zap,
} from "lucide-react";
import type { ServiceCategory } from "@/types";

export const serviceCategories: ServiceCategory[] = [
  {
    id: "electricidad",
    title: "Electricidad e instrumentación",
    description:
      "Proyectos y ejecución de obras eléctricas para entornos industriales y comerciales, con enfoque en seguridad, continuidad operativa y cumplimiento técnico.",
    items: [
      {
        title: "Proyectos de electrificación",
        description: "Elaboración y ejecución de proyectos de electrificación.",
        icon: Zap,
      },
      {
        title: "Instalaciones eléctricas",
        description: "Instalaciones eléctricas industriales y comerciales.",
        icon: Plug,
      },
      {
        title: "Control y automatización",
        description: "Control y automatización de procesos.",
        icon: Cpu,
      },
      {
        title: "Tableros eléctricos",
        description: "Elaboración de tableros eléctricos de control y de fuerza.",
        icon: LayoutPanelTop,
      },
      {
        title: "Aire acondicionado",
        description: "Instalación de equipos de aire acondicionado.",
        icon: Snowflake,
      },
      {
        title: "Mantenimiento eléctrico",
        description: "Mantenimiento de tableros, motores eléctricos y sistemas eléctricos.",
        icon: Wrench,
      },
    ],
  },
  {
    id: "metalicas",
    title: "Construcciones metálicas",
    description:
      "Diseño, fabricación, montaje y mantenimiento de estructuras metálicas e inoxidables, además de obras civiles complementarias.",
    items: [
      {
        title: "Estructuras metálicas e inoxidables",
        description: "Diseño y fabricación de estructuras metálicas e inoxidables.",
        icon: Ruler,
      },
      {
        title: "Canalizaciones eléctricas",
        description: "Fabricación de canalizaciones eléctricas.",
        icon: Cable,
      },
      {
        title: "Techos y puertas metálicas",
        description: "Fabricación de techos y puertas metálicas.",
        icon: Warehouse,
      },
      {
        title: "Escaleras metálicas",
        description: "Fabricación de escaleras metálicas.",
        icon: Footprints,
      },
      {
        title: "Montaje y desmontaje",
        description: "Montaje y desmontaje de estructuras metálicas empernadas.",
        icon: Construction,
      },
      {
        title: "Mantenimiento y pintado",
        description: "Mantenimiento y pintado de estructuras metálicas.",
        icon: PaintRoller,
      },
      {
        title: "Obras civiles",
        description: "Ejecución de obras civiles.",
        icon: HardHat,
      },
    ],
  },
];

/** Opciones del selector "Tipo de servicio" del formulario. */
export const serviceOptions = [
  ...serviceCategories.map((c) => ({ value: c.id, label: c.title })),
  { value: "otro", label: "Otro / No estoy seguro" },
] as const;

export const SERVICE_VALUES = ["electricidad", "metalicas", "otro"] as const;
