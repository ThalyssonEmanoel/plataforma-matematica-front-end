import { z } from "zod";

export const usuarioCreateSchema = z.object({
  Nome: z.string().min(1, {
    message: "Nome é obrigatório.",
  }).max(100, {
    message: "Nome muito grande.",
  }),
  matricula: z.string().min(13, {
    message: "A matrícula deve ter no minímo 13 dígitos.",
  }).max(18, {
    message: "matricula muito grande.",
  }),
  grupo: z
    .string({
      required_error: "Você precisa selecionar um grupo."
    }).nonempty({
      message: "Você precisa selecionar uma turma.",
    }),
  senha: z
    .string()
    .min(6, {
      message: "Senha deve ter no minímo 6 dígitos.",
    })
});