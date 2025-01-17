import { z } from "zod";

export const moduloSchema = z.object({
  titulo: z.string().min(2, {
    message: "O nome do módulo deve ter pelo menos 2 caracteres.",
  }).max(45, {
    message: "A descrição deve ter no máximo 45 caracteres.",
  }),
  descricao: z.string().min(10, {
    message: "A descrição deve ter pelo menos 10 caracteres.",
  }).max(200, {
    message: "A descrição deve ter no máximo 200 caracteres.",
  }),
  imagem: z
    .any()
    .refine((file) => file instanceof File, {
      message: "A imagem deve ser um arquivo válido.",
    })
    .refine((file) => file && file.size <= 5 * 1024 * 1024, {
      message: "A imagem deve ter no máximo 5MB.",
    }),
  turma_id: z.string().nonempty({
    message: "Você precisa selecionar uma turma.",
  }),
});

export const aulaSchemaAtualizarCriar = z.object({
  id: z.coerce.number().int().optional(),
  modulo_id: z.coerce.number().int().optional(),
  titulo: z.string({
      invalid_type_error: "Título precisa ser uma String",
  }).min(1).max(100).optional(),
  video: z.string({
      invalid_type_error: "Video precisa ser uma String",
  }).url({
      message: "URL inválida",
  }).max(240).optional(),
  descricao: z.string({
      invalid_type_error: "Descrição precisa ser uma String",
  }).optional(),
});


