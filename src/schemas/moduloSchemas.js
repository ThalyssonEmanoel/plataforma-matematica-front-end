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

export const moduloSchemaAtualizar = z.object({
  moduleName: z.string().min(2, {
    message: "O nome do módulo deve ter pelo menos 2 caracteres.",
  }).max(45, {
    message: "A descrição deve ter no máximo 45 caracteres.",
  }).optional(),
  moduleDescription: z.string().min(10, {
    message: "A descrição deve ter pelo menos 10 caracteres.",
  }).max(200, {
    message: "A descrição deve ter no máximo 200 caracteres.",
  }).optional(),
  imageCard: z
    .any()
    .refine((file) => file instanceof File, {
      message: "A imagem deve ser um arquivo válido.",
    })
    .refine((file) => file && file.size <= 5 * 1024 * 1024, {
      message: "A imagem deve ter no máximo 5MB.",
    }).optional(),
  turma: z.string().nonempty({
    message: "Você precisa selecionar uma turma.",
  }).optional(),
});
