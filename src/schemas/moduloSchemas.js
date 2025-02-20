import { z } from "zod";

export const moduloSchema = z.object({
  titulo: z.string().min(2, {
    message: "Título é obrigatório.",
  }).max(45, {
    message: "Título muito grande.",
  }),
  descricao: z.string().min(1, {
    message: "A Descrição é obrigatória.",
  }).max(125, {
    message: "Descrição muito grande.",
  }),
  imagem: z
    .any()
    .refine((file) => file instanceof File, {
      message: "Selecione uma imagem.",
    })
    .refine((file) => file && file.size <= 5 * 1024 * 1024, {
      message: "A imagem deve ter no máximo 5MB.",
    })
    .refine((file) => {
      if (!file) return false;
      const allowedExtensions = ["jpeg", "jpg", "png", "JPEG", "JPG", "PNG"];
      const fileExtension = file.name.split('.').pop();
      return allowedExtensions.includes(fileExtension);
    }, {
      message: "Insira um arquivo válido.",
    }),
    turma_id: z.string({message: "Você precisa selecionar uma turma."})
      .nonempty({
      message: "Você precisa selecionar uma turma.",
    }),
});

export const aulaSchemaAtualizarCriar = z.object({
  id: z.coerce.number().int().optional(),
  modulo_id: z.coerce.number().int().optional(),
  titulo: z.string({
      message: "Título precisa ser uma String",
  }).min(1,{message: "Título é obrigatório.",}).max(100,{message: "Título muito grande.",}).optional(),

  video: z.string().min(1,{message: "O vídeo é obrigatório.",}).url({ message: "URL inválida.",}).max(240).optional(),

  descricao: z.string().min(1,{message: "A Descrição é obrigatória.",}).optional(),
});


