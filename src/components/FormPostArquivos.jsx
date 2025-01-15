"use client";

import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import Submit from "./Submit";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { fetchApi } from "@/utils/fetchApi";

export default function FormPostArquivos({ aula, fecharModal }) {
  const [arquivosAula, setArquivosAula] = useState(null);

  const { isLoading, error, data } = useQuery({
    queryKey: ["arquivosPost", arquivosAula],
    queryFn: async () => {
      const response = await fetchApi(
        process.env.NEXT_PUBLIC_API_URL + "arquivos",
        "POST",
        arquivosAula,
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkYXRhIjp7Il9pZCI6Mn0sImlhdCI6MTczNDQ4NjI2MSwiZXhwIjoxNzQ3NDQ2MjYxfQ.R71ByTnt_3UbuPCnmHTM1Esxmd5cLDQk7cS9Zle8RQY"
      );
      if (response.isError) {
        throw response;
      } else {
        return response;
      }
    },
    enabled: !!arquivosAula,
  });

  const form = useForm({
    defaultValues: {
      gabarito: [],
      conteudo: []
    },
  });

  const { setValue } = form;

  const onSubmit = (data) => {
    const formData = new FormData();

    data.conteudo.forEach((file) => {
      formData.append("conteudo", file);
    });

    data.gabarito.forEach((file) => {
      formData.append("gabarito", file);
    });
    formData.append("aula_id", aula?.id)
    setArquivosAula(formData);

    if (arquivosAula) {
      fecharModal();
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 flex flex-col items-center text-white">

        <FormField
          control={form.control}
          name="conteudo"
          render={({ field }) => {
            const [fileNames, setFileNames] = useState([]);

            const handleFileChange = (e) => {
              const files = Array.from(e.target.files);
              setFileNames(files.map((file) => file.name));
              field.onChange(files);
            };

            return (
              <FormItem>
                <div className="flex flex-col w-80 pb-5">
                  <FormLabel className="mb-2">Conteúdo</FormLabel>
                  <FormControl>
                    <Input
                      id="conteudo"
                      type="file"
                      multiple
                      onChange={handleFileChange}
                    />
                  </FormControl>
                  <div className="mt-2 text-sm">
                    {fileNames.length > 0
                      ? fileNames.join(", ")
                      : "Nenhum arquivo selecionado"}
                  </div>
                </div>
                <FormMessage />
              </FormItem>
            );
          }}
        />

        <FormField
          control={form.control}
          name="gabarito"
          render={({ field }) => {
            const [fileNames, setFileNames] = useState([]);

            const handleFileChange = (e) => {
              const files = Array.from(e.target.files);
              setFileNames(files.map((file) => file.name));
              field.onChange(files);
            };

            return (
              <FormItem>
                <div className="flex flex-col w-80 pb-5">
                  <FormLabel className="mb-2">Gabarito</FormLabel>
                  <FormControl>
                    <Input
                      id="gabarito"
                      type="file"
                      multiple
                      onChange={handleFileChange}
                    />
                  </FormControl>
                  <div className="mt-2 text-sm">
                    {fileNames.length > 0
                      ? fileNames.join(", ")
                      : "Nenhum arquivo selecionado"}
                  </div>
                </div>
                <FormMessage />
              </FormItem>
            );
          }}
        />

        <Submit texto="Enviar" largura="12rem" />
      </form>
    </Form>
  );
}
