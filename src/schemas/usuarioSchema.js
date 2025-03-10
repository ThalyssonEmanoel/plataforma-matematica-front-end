import { z } from "zod";

export const usuarioCreateSchema = z.object({
  nome: z.string().min(1, {
    message: "Nome é obrigatório.",
  }).max(45, {
    message: "Nome deve ter no máximo 45 caracteres.",
  }),
  matricula: z.string().min(13, {
    message: "A matrícula deve ter no minímo 13 dígitos.",
  }).max(15, {
    message: "A matrícula deve ter no máximo 15 caracteres.",
  }),
  active: z.boolean(),
  senha: z
  .string()
  .min(6, {
    message: "Senha deve ter no minímo 6 dígitos.",
  }),
  grupo_id: z
    .string()
    .refine((val) => !isNaN(parseInt(val)), {
      message: "Você precisa selecionar um grupo.",
    })
    .transform((val) => parseInt(val)),
});