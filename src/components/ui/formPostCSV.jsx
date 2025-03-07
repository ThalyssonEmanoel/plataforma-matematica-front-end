"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { fetchApi } from "@/utils/fetchApi";
import { InputArquivos } from "../ui/input-arquivos";
import Submit from "../Submit";

export default function FormPostArquivos({  fecharModal }) {
  const [arquivoCSV, setArquivoCSV] = useState(null);

  const { isLoading, error, data } = useQuery({
    queryKey: ["arquivosPost", arquivoCSV],
    queryFn: async () => {
      const response = await fetchApi(
        process.env.NEXT_PUBLIC_API_URL + "arquivos",
        "POST",
        arquivoCSV,
        process.env.NEXT_PUBLIC_PROFESSOR_TOKEN
      );
      if (response.isError) {
        throw response;
      } else {
        fecharModal()
        return response;
      }
    },
    enabled: !!arquivoCSV,
  });

  const form = useForm({
    defaultValues: {
      CSV: [],
    },
  });

  const { setValue } = form;

  const onSubmit = (data) => {
    const formData = new FormData();

    data.conteudo.forEach((file) => {
      formData.append("conteudo", file);
    });

    data.CSV.forEach((file) => {
      formData.append("CSV", file);
    });
    formData.append("aula_id", aula?.id)
    setArquivoCSV(formData);

  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 flex flex-col items-center text-white">

        <FormField
          control={form.control}
          name="CSV"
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
                    <FormLabel className="mb-2">CSV</FormLabel>
                    <FormControl>
                      <InputArquivos
                        id="CSV"
                        multiple
                        onChange={handleFileChange}
                      />
                    </FormControl>
                  </div>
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
                  { files.length == 0 && <span>Nenhum arquivo selecionado</span>}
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

export { FormPostArquivos };
