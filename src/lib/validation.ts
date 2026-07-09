import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome completo"),
  email: z.string().trim().email("E-mail inválido"),
  password: z.string().min(8, "A senha deve ter no mínimo 8 caracteres"),
  tiktokHandle: z
    .string()
    .trim()
    .min(2, "Informe seu @ do TikTok")
    .transform((v) => (v.startsWith("@") ? v : `@${v}`)),
  phone: z.string().trim().optional().or(z.literal("")),
  followersCount: z.coerce.number().int().min(0, "Número de seguidores inválido"),
  niche: z.string().trim().min(2, "Informe seu nicho de conteúdo"),
});

export type RegisterInput = z.infer<typeof registerSchema>;

export const reviewSchema = z.object({
  affiliateId: z.string().min(1),
  action: z.enum(["APPROVE", "REJECT"]),
  rejectionReason: z.string().trim().optional(),
});

export type ReviewInput = z.infer<typeof reviewSchema>;
