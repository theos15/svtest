import { z } from "zod";
import type { VatValue } from "./types";

export const ownerSchema = z.object({
  firstName: z.string().trim().min(1, "Owner first name required"),
  lastName: z.string().trim().optional(),
  phone: z.string().trim().optional(),
  email: z.string().trim().optional(),
  relationship: z.string().trim().optional(),
  actingForOwner: z.boolean().optional(),
  ownerActingForContact: z.boolean().optional(),
}).superRefine((data, ctx) => {
  if (!data.phone && !data.email) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Phone or email required.",
      path: ["phone"],
    });
  }
});

export const businessSchema = z.object({
  businessName: z.string().trim().min(1, "Business name required"),
  phone: z.string().trim().optional(),
  email: z.string().trim().optional(),
  vatRegistered: z.enum(["yes", "no", "unknown"]),
}).superRefine((data, ctx) => {
  if (!data.phone && !data.email) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Phone or email required.",
      path: ["phone"],
    });
  }
});

export const contactDetailsSchema = z.object({
  phone: z.string().trim().optional(),
  email: z.string().trim().optional(),
  whatsapp: z.enum(["yes", "no", "unknown"]),
  region: z.string().optional(),
}).superRefine((data, ctx) => {
  if (!data.phone && !data.email) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Phone or email required.",
      path: ["phone"],
    });
  }
});

export const vatOptions: VatValue[] = ["yes", "no", "unknown"];

export function hasContactInfo(value: { phone?: string; email?: string }) {
  return Boolean(value.phone?.trim() || value.email?.trim());
}
