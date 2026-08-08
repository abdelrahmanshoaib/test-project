import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("بريد إلكتروني غير صالح"),
  password: z.string().min(1, "كلمة المرور مطلوبة"),
});

export const appUpsertSchema = z.object({
  title: z.string().trim().min(2, "العنوان قصير جدًا").max(80),
  slug: z
    .string()
    .trim()
    .min(2, "المعرف قصير جدًا")
    .max(50)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "استخدم أحرفًا إنجليزية صغيرة وأرقامًا مع شرطات فقط"),
  description: z.string().trim().max(400).optional().default(""),
  category: z.string().trim().max(50).optional().default("عام"),
  status: z.enum(["DRAFT", "PUBLISHED", "PAUSED"]).optional().default("DRAFT"),
  html: z.string().max(500_000).optional().default(""),
  css: z.string().max(500_000).optional().default(""),
  js: z.string().max(500_000).optional().default(""),
});

export type AppUpsertInput = z.infer<typeof appUpsertSchema>;
