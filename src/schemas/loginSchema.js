import { z } from "zod";

export const loginSchema = z.object({
  matricula: z.string({message: "Informe a matrícula",}).min(6,{message: "Informe a matrícula.",}),
  senha: z.string({message: "Informe a senha",}).min(8,{message: "Informe a senha.",}),
});


