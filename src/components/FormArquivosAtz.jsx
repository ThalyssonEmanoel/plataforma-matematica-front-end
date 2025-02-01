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
import { fetchApi } from "@/utils/fetchApi";
import { InputArquivos } from "./ui/input-arquivos";
import FormArquivosDelete from "./FormArquivosDelete";
import Image from "next/image";

export default function FormArquivosAtz({ aula, fecharModal, modalArquivos }) {
  const [arquivosAula, setArquivosAula] = useState(null);

  const { isLoading, error, data } = useQuery({
    queryKey: ["arquivosPost", arquivosAula],
    queryFn: async () => {
      const response = await fetchApi(
        process.env.NEXT_PUBLIC_API_URL + "arquivos",
        "POST",
        arquivosAula,
        process.env.NEXT_PUBLIC_PROFESSOR_TOKEN
      );
      if (response.isError) {
        throw response;
      } else {
        fecharModal();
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

  const onSubmit = (data) => {
    const formData = new FormData();

    data.conteudo.forEach((file) => {
      formData.append("conteudo", file);
    });

    data.gabarito.forEach((file) => {
      formData.append("gabarito", file);
    });
    formData.append("aula_id", aula?.id)
    if (data.gabarito.length != 0 | data.conteudo.length != 0) {
      setArquivosAula(formData);
    } else {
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
            const [files, setFiles] = React.useState([]);

            const handleFileChange = (e) => {
              const newFiles = Array.from(e.target.files);
              const updatedFiles = [...files, ...newFiles];

              const uniqueFiles = updatedFiles.reduce((acc, file) => {
                if (!acc.find((f) => f.name === file.name)) {
                  acc.push(file);
                }
                return acc;
              }, []);

              setFiles(uniqueFiles);
              field.onChange(uniqueFiles);

              e.target.value = "";
            };

            const removeFile = (fileName) => {
              const updatedFiles = files.filter((file) => file.name !== fileName);
              setFiles(updatedFiles);
              field.onChange(updatedFiles);
            };

            return (
              <FormItem>
                <div className="flex flex-col w-72 pb-5">
                  <div className="flex items-center justify-between">
                    <FormLabel className="mb-2">Conteúdo</FormLabel>
                    <FormControl>
                      <InputArquivos
                        id="conteudo"
                        multiple
                        onChange={handleFileChange}
                      />
                    </FormControl>
                  </div>
                  <FormArquivosDelete aula_id={aula?.id} tipoArquivo="conteudo"></FormArquivosDelete>

                  {files.length == 0 ? <span className="pr-3 pl-3 pt-4">Selecione novos conteúdos...</span> : null}

                  <div className="mt-2 text-sm space-y-2">
                    {files.map((file) => (
                      <div key={file.name} className="flex items-center justify-start">
                        <button
                          type="button"
                          onClick={() => removeFile(file.name)}
                          className="ml-2"
                        >
                          <img
                            src="/lixeiraVermelha.png"
                            alt="Remover arquivo"
                            className="h-5 w-5"
                          />
                        </button>
                        <span
                          className="truncate max-w-[calc(100%-2rem)]"
                          title={file.name}
                        >
                          {file.name}
                        </span>
                      </div>
                    ))}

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
            const [files, setFiles] = React.useState([]);

            const handleFileChange = (e) => {
              const newFiles = Array.from(e.target.files);
              const updatedFiles = [...files, ...newFiles];

              const uniqueFiles = updatedFiles.reduce((acc, file) => {
                if (!acc.find((f) => f.name === file.name)) {
                  acc.push(file);
                }
                return acc;
              }, []);

              setFiles(uniqueFiles);
              field.onChange(uniqueFiles);

              // Reseta o valor do input
              e.target.value = "";
            };

            const removeFile = (fileName) => {
              const updatedFiles = files.filter((file) => file.name !== fileName);
              setFiles(updatedFiles);
              field.onChange(updatedFiles);
            };

            return (
              <FormItem>
                <div className="flex flex-col w-72 pb-5">
                  <div className="flex items-center justify-between">
                    <FormLabel className="mb-2">Gabarito</FormLabel>
                    <FormControl>
                      <InputArquivos
                        id="gabarito"
                        multiple
                        onChange={handleFileChange}
                      />
                    </FormControl>
                  </div>
                  <FormArquivosDelete aula_id={aula?.id} tipoArquivo="gabarito"></FormArquivosDelete>

                  {files.length == 0 ? <span className="pr-3 pl-3 pt-4">Selecione novos gabaritos...</span> : <span className="pr-3 pl-3 pt-4">Novos gabaritos: {files.length}</span>}

                  <div className="mt-2 text-sm space-y-2">
                    {files.map((file) => (
                      <div key={file.name} className="flex items-center justify-start">
                        <button
                          type="button"
                          onClick={() => removeFile(file.name)}
                          className="ml-2"
                        >
                          <img
                            src="/lixeiraVermelha.png"
                            alt="Remover arquivo"
                            className="h-5 w-5"
                          />
                        </button>
                        <span
                          className="truncate max-w-[calc(100%-2rem)]"
                          title={file.name}
                        >
                          {file.name}
                        </span>
                      </div>
                    ))}


                  </div>
                </div>
                <FormMessage />
              </FormItem>
            );
          }}
        />

        <Submit texto="Enviar" largura="12rem" />

        <button onClick={modalArquivos} className="w-3/5 p-4 flex items-center justify-center border-t-2 border-gray-400">
          <Image src="/de-volta.png" alt="editar aula" className="" width={20} height={20} />
          <p className="p-1 hover:underline text-[15px]">Voltar</p>
        </button>

      </form>
    </Form>
  );
}
