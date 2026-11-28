import { z } from "zod";
import { SERVICE_VALUES } from "@/data/services";

/** Elimina caracteres de control y normaliza espacios (sanitización básica de entrada). */
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
export const clean = (value: string) => value.replace(CONTROL_CHARS, "").trim();

const text = (label: string, min: number, max: number) =>
  z
    .string({ error: `${label} es obligatorio.` })
    .transform(clean)
    .pipe(
      z
        .string()
        .min(min, `Ingrese al menos ${min} caracteres.`)
        .max(max, `Máximo ${max} caracteres.`),
    );

export const contactSchema = z.object({
  nombre: text("El nombre", 2, 80),
  empresa: z
    .string()
    .transform(clean)
    .pipe(z.string().max(120, "El nombre de la empresa es demasiado largo."))
    .optional()
    .default(""),
  telefono: z
    .string({ error: "El teléfono es obligatorio." })
    .transform(clean)
    .pipe(
      z
        .string()
        .regex(/^[+()\d\s-]{7,20}$/, "Ingrese un teléfono válido (solo números, espacios, + o guiones).")
        .refine((v) => v.replace(/\D/g, "").length >= 7, "Ingrese un teléfono válido."),
    ),
  correo: z
    .string({ error: "El correo es obligatorio." })
    .transform((v) => clean(v).toLowerCase())
    .pipe(z.string().max(120).pipe(z.email("Ingrese un correo electrónico válido."))),
  servicio: z.enum(SERVICE_VALUES, { error: "Seleccione un tipo de servicio." }),
  mensaje: text("La descripción del proyecto", 10, 2000),
  consentimiento: z.boolean().refine((v) => v === true, "Debe aceptar el tratamiento de sus datos para continuar."),
  /** Honeypot: los humanos no lo ven ni lo completan. */
  website: z.string().max(500).optional().default(""),
  /** Marca de tiempo (ms) de cuando se mostró el formulario; detecta envíos instantáneos de bots. */
  startedAt: z.number().optional(),
  turnstileToken: z.string().optional(),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;
