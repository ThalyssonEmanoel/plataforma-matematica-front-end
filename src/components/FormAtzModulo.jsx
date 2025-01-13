"use client";

import React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { fetchApi } from "@/utils/fetchApi";
import { moduloSchema } from "../schemas/moduloSchemas";

export default function FormAtzModulo() {
  const { isLoading, error, data } = useQuery({
    queryKey: ["modulosData"],
    queryFn: async () => {
      const response = await fetchApi(process.env.NEXT_PUBLIC_API_URL + "modulos", "PATCH");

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

  const onSubmit = (data) => {
    console.log("Informações submetidas:", data);
  };

  return (
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 flex flex-col items-center">
          {/* Campo de Título */}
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

          {/* Campo de Descrição */}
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

          {/* Campo para Upload de Imagem */}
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
                  <FormLabel className="ml-4 mt-10 text-lg">
                    Aperte o botão e insira uma imagem
                  </FormLabel>
                </div>
                <FormMessage className="pl-4 mt-5" />
              </FormItem>
            )}
          />

          {/* Campo de Seleção de Ano */}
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

          {/* Botão de Enviar */}
          <Button
            type="submit"
            className="btn h-10 border border-cinza_c2 bg-verde rounded text-sm shadow-xl hover:text-white hover:bg-verde_escuro duration-300 w-60 text-black"
          >
            Atualizar
          </Button>
        </form>
      </Form>
  );
}
