"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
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
import { showToast } from "@/utils/responseMenssage";

export function FormPostCSV({ fecharModal }) {
  const form = useForm({
    defaultValues: {
      csvFile: [],
    },
  });

  const mutation = useMutation({
    mutationFn: async (formData) => {
      const response = await fetchApi(
        process.env.NEXT_PUBLIC_API_URL + "usuario/csv",
        "POST",
        formData,
        process.env.NEXT_PUBLIC_PROFESSOR_TOKEN
      );

      if (response.code === 201 || response.code === 200) {
        showToast(201, "Usuários");
        fecharModal(); // Fechar o modal ao sucesso
      } else if (response.code === 404) {
        showToast(400, "CSV", "Por favor, envie um arquivo CSV válido.");
      } else if (response.code === 500) {
        showToast(500, "CSV", "Erro interno no servidor ao processar arquivo CSV.");
      }
      return response;
    },
  });

  const onSubmit = (data) => {
    const formData = new FormData();
    data.csvFile.forEach((file) => {
      formData.append("file-csv", file);
    });
    mutation.mutate(formData);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 flex flex-col items-center text-white" data-test="formPostCSV">
        <FormField
          control={form.control}
          name="csvFile"
          render={({ field }) => {
            const [files, setFiles] = useState([]);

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
                    <FormLabel className="mb-2" data-test="labelCSV">CSV</FormLabel>
                    <FormControl>
                      <InputArquivos
                        id="csvFile"
                        multiple
                        onChange={handleFileChange}
                        data-test="inputCSV"
                      />
                    </FormControl>
                  </div>
                  <div className="mt-2 text-sm space-y-2" data-test="listaArquivosCSV">
                    {files.map((file) => (
                      <div key={file.name} className="flex items-center justify-start" data-test={`arquivoCSV-${file.name}`}>
                        <button
                          type="button"
                          onClick={() => removeFile(file.name)}
                          className="ml-2"
                          data-test={`botaoRemoverArquivo-${file.name}`}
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
                    {files.length === 0 && <span data-test="nenhumArquivoSelecionado">Nenhum arquivo selecionado</span>}
                  </div>
                </div>
                <FormMessage />
              </FormItem>
            );
          }}
        />
        <Submit texto="Enviar" largura="12rem" data-test="botaoEnviarCSV" />
      </form>
    </Form>
  );
}
