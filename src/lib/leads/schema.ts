import { z } from "zod";

export const LEAD_STATUSES = ["new", "qualified", "contacted", "consultation", "mandate", "property_identified", "acquired", "closed"] as const;
export const LEAD_STATUS_LABEL: Record<(typeof LEAD_STATUSES)[number], string> = {
  new: "Nouveau",
  qualified: "Qualifié",
  contacted: "Contacté",
  consultation: "Consultation planifiée",
  mandate: "Mandat de recherche",
  property_identified: "Bien identifié",
  acquired: "Acquisition réalisée",
  closed: "Clôturé",
};

export const LEAD_SOURCES = ["lifestyle_match", "address_analysis", "property_inquiry", "contact", "consultation"] as const;

export const leadInput = z.object({
  source: z.enum(LEAD_SOURCES),
  firstName: z.string().trim().min(1, "Merci d'indiquer votre prénom.").max(80),
  lastName: z.string().trim().min(1, "Merci d'indiquer votre nom.").max(80),
  email: z.string().trim().email("Adresse e-mail invalide.").max(160),
  phone: z
    .string()
    .trim()
    .max(40)
    .regex(/^[+0-9 ().-]*$/, "Numéro de téléphone invalide.")
    .optional()
    .or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
  /** Contact form only: what the request is about, and how the person prefers to be reached. */
  subject: z.string().trim().max(80).optional().or(z.literal("")),
  contactPref: z.enum(["email", "phone"]).optional(),
  consent: z.literal(true, { errorMap: () => ({ message: "Votre accord est nécessaire pour que nous puissions vous répondre." }) }),
  /** Structured context (Lifestyle Match answers, analysed address, property slug…). */
  payload: z.record(z.unknown()).default({}),
  /** Honeypot — must stay empty. */
  company: z.string().max(0).optional().or(z.literal("")),
});

export type LeadInput = z.infer<typeof leadInput>;
export type Lead = Omit<LeadInput, "consent" | "company"> & {
  id: string;
  createdAt: string;
  status: (typeof LEAD_STATUSES)[number];
  summary: string;
  notes: { at: string; by: string; text: string }[];
};
