"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { useQuery } from "@tanstack/react-query";
// import Button from "@/components/button";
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
import { moduloSchema } from "../../../../schemas/moduloSchemas.js";
import CustomCard from "@/components/card.jsx";
import React from "react";

export default function ModulosCadastrar() {
  const { isLoading, error, data } = useQuery({
    queryKey: ['repoData'],
    queryFn: async () => {
      const response = await fetchApi(process.env.NEXT_PUBLIC_API_URL + 'modulos', 'POST')

      if (response.isError) {
        throw response;
      } else {
        return response;
      }
    },
  });

  const form = useForm({
    resolver: zodResolver(moduloSchema),
    defaultValues: {
      moduleName: "",
      moduleDescription: "",
      imageCard: null,
      turma: "",
    },
  });

  const { watch, setValue } = form;
  const moduleName = watch("moduleName");
  const moduleDescription = watch("moduleDescription");
  const imageCard = watch("imageCard");

  function onSubmit(data) {
    console.log("Informações:", data);
  }

  if (isLoading) {
    return (
      <main className="flex items-center justify-center h-screen">
        <div className="border-t-4 border-verde border-solid w-16 h-16 rounded-full animate-spin"></div>
      </main>
    );
  }

  if (error) {
    return <span>Ocorreu um erro: {error.message}</span>;
  }

  return (
    <main className="flex flex-col font-varela h-screen">
      <Header
        texto={{
          nome1: "Módulos",
          nome2: "Usuários",
          nome3: "Criando Módulo",
        }}
        link={{
          n1: "/modulos",
          n2: "/usuarios",
          n3: "/modulos/cadastrar",
        }}
        mainPage="nome3"
      />
      <div className="flex flex-row flex-grow">
        <div className="flex w-1/2 items-center justify-center flex-col">
          <h1 className="mr-72 mb-2 ">Exemplo pronto:</h1>
          <CustomCard
            titulo={moduleName || "Título do Módulo"}
            description={moduleDescription || "Descrição do módulo."}
            img={imageCard ? URL.createObjectURL(imageCard) : "/random_people.jpg"}
          />
        </div>
        <div className="flex w-1/2 bg-neutral-800 text-white items-center justify-center border-t-4 border-zinc-400">
          <div className="w-1/2 flex flex-col items-center">
            <h1 className="font-varela text-4xl text-center mb-10">Criar módulo</h1>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 flex flex-col items-center">
                <FormField
                  control={form.control}
                  name="moduleName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg">Título</FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          className="w-96"
                          placeholder="Ex: Equações fatoriais"
                          {...field}
                        />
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
                      <FormLabel className="text-lg">Descrição</FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          className="w-96 h-20"
                          placeholder="Insira uma breve descrição aqui."
                          {...field}
                        />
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
                      <div className="flex items-center pb-5 pl-2">
                      <FormControl>
                        <Input
                          id="picture"
                          type="file"
                          onChange={(e) => field.onChange(e.target.files[0])}
                        />
                      </FormControl>
                      <FormLabel className="ml-4 mt-10 text-lg">Aperte o botão e insira uma imagem</FormLabel>
                      </div>
                      <FormMessage className="pl-4 mt-5" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="turma"
                  render={({ field }) => (
                    <FormItem>
                      <Select onValueChange={(value) => setValue("turma", value)}>
                        <FormLabel className="text-base">Relacionar ano</FormLabel>
                        <SelectTrigger className="w-[130px] mr-64 text-lg mb-2">
                          <SelectValue placeholder="Série" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="1">1º Ano</SelectItem>
                            <SelectItem value="2">2º Ano</SelectItem>
                            <SelectItem value="3">3º Ano</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                        <FormMessage />
                      </Select>
                    </FormItem>
                  )}
                />
                <Button 
                type="submit" 
                className="btn h-10 border border-cinza_c2 bg-verde rounded text-sm shadow-xlhover:text-white hover:bg-verde_escuro duration-300 w-60 text-black" 
                >Criar</Button>
                {/* <Button texto="Criar" tipo="submit" largura="15rem" /> */}
              </form>
            </Form>
          </div>
        </div>
      </div>
    </main>
  );
}