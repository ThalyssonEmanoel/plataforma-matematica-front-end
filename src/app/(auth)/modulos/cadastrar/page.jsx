"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import Header from "@/components/nav-menu"
import { fetchApi } from "@/utils/fetchApi";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ImagePlus } from "lucide-react";

const FormSchema = z.object({
  moduleName: z.string().min(2, {
    message: "O nome do módulo deve ter pelo menos 2 caracteres.",
  }),
  moduleDescription: z.string().min(10, {
    message: "A descrição deve ter pelo menos 10 caracteres.",
  }),
  imageCard: z
    .any()
    .refine((file) => file instanceof File, {
      message: "A imagem deve ser um arquivo válido.",
    })
    .refine((file) => file && file.size <= 5 * 1024 * 1024, {
      message: "A imagem deve ter no máximo 5MB.",
    }),
  turma: z.string().nonempty({
    message: "Você precisa selecionar uma turma.",
  }),
})

export default function ModulosCadastrar() {
  const { isLoading, error, data } = useQuery({
    queryKey: ['repoData'],
    queryFn: async () => {
      const response = await fetchApi(process.env.NEXT_PUBLIC_API_URL + 'modulos/cadastrar')

      if (response.isError) {
        throw response;
      } else {
        return response;
      }
    },
  });

  const form = useForm({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      moduleName: "",
      moduleDescription: "",
      imageCard: null,
      turma: "",
    },
  })

  function onSubmit(data) {
    console.log("Informações:", data)
  }

  if (isLoading) {
    return (
      <main className="flex items-center justify-center h-screen">
        <div className="border-t-4 border-verde border-solid w-16 h-16 rounded-full animate-spin"></div>
      </main>
    )
  }

  if (error) {
    return <span>Ocorreu um erro: {error.message}</span>;
  }

  return (
    <main className="flex flex-col gap-4 font-varela">
      <Header 
        texto={{
          nome1: "Módulos", 
          nome2: "Usuários",
          nome3:"Criando Módulo" 
        }} 
        link={{
          n1:"/modulos",
          n2:"/usuarios",
          n3:"/modulos/cadastrar"
        }}
        mainPage="nome3"  
      />
      <div> 
        <h1 className="font-varela text-2xl">Criar módulo</h1>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="moduleName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome do Módulo</FormLabel>
                  <FormControl className="grid w-full max-w-sm items-center gap-1.5">
                    <Input placeholder="Ex: Equações fatoriais" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="moduleDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descrição do Módulo</FormLabel>
                  <FormControl className="grid w-full max-w-sm items-center gap-1.5">
                    <Input placeholder="Insira uma breve descrição aqui." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="imageCard"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Aperte o botão e insira uma imagem</FormLabel>
                  <FormControl className="grid w-full max-w-sm items-center gap-1.5">
                    <Input id="picture" type="file" onChange={(e) => field.onChange(e.target.files[0])} className="border-black ml-10"/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Select>
              <FormField
                control={form.control}
                name="turma"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Relacionar ano</FormLabel>
                    <SelectTrigger className="w-[130px]">
                      <SelectValue placeholder="Série" {...field} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="ano1" >1º Ano</SelectItem>
                        <SelectItem value="ano2">2º Ano</SelectItem>
                        <SelectItem value="ano3">3º Ano</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </Select>
            <Button type="submit">Criar</Button>
          </form>
        </Form>
      </div>
    </main>
  )
}