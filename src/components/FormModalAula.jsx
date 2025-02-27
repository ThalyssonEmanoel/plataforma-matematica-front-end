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
import { aulaSchemaAtualizarCriar } from "../schemas/moduloSchemas";
import FormPostArquivos from "./FormPostArquivos";
import ModalBase from "./modalBase";
import { useQueryClient } from "@tanstack/react-query";
import { Textarea } from "./ui/textarea";
import Image from "next/image";


export default function FormModalAula({ modulo_id, fecharModal, isOpen }) {

  const queryClient = useQueryClient()

  const [dadosForm, setDadosForm] = useState(null);
  const [aulaCriada, setAulaCriada] = useState(null);

  const { isLoading, error, data } = useQuery({
    queryKey: ["aulaPost", dadosForm],
    queryFn: async () => {
      const response = await fetchApi(
        process.env.NEXT_PUBLIC_API_URL + "aula/",
        "POST",
        dadosForm,
        process.env.NEXT_PUBLIC_PROFESSOR_TOKEN
      );
      if (response.error) {
        throw response;
      } else {
        queryClient.invalidateQueries(["getAulaGerenciar"])
        setAulaCriada(response)
        return response;
      }
    },
    enabled: !!dadosForm,
  });

  const form = useForm({
    resolver: zodResolver(aulaSchemaAtualizarCriar),
    defaultValues: {
      titulo: "",
      descricao: "",
      video: "",
    },
  });

  const onSubmit = (dataForm) => {
    dataForm["modulo_id"] = modulo_id
    setDadosForm(dataForm)
  };

  {
    if (aulaCriada) {
      return (
        <>
          <ModalBase
            isOpen={isOpen}
            onClose={fecharModal}
            title="Adicionar Arquivos"
          >
            <FormPostArquivos aula={aulaCriada.data} fecharModal={fecharModal}></FormPostArquivos>
          </ModalBase>
        </>
      )
    } else {
      return (
        <>
          <ModalBase
            isOpen={isOpen}
            onClose={fecharModal}
            title="Criar aula"
          >
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 flex flex-col items-center text-white">
                <FormField
                  control={form.control}
                  name="titulo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm">Título</FormLabel>
                      <FormControl>
                        <Input
                          data-test="inputTitulo"
                          type="text"
                          className="w-80"
                          value={field.value}
                          placeholder="Ex: Equações fatoriais"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage data-test="errorTitulo"/>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="descricao"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base">Descrição</FormLabel>
                      <FormControl>
                        <Textarea
                          data-test="inputDescricao"
                          className="w-80 h-20"
                          placeholder="Insira uma breve descrição aqui."
                          {...field}
                        />
                      </FormControl>
                      <FormMessage data-test="errorDescricao"/>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="video"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm">Link da vídeoAula</FormLabel>
                      <FormControl>
                        <Input
                        data-test="inputUrl"
                          type="text"
                          className="w-80"
                          value={field.value}
                          placeholder="http://youtube.com.br/08nj98"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage data-test="errorUrl"/>
                    </FormItem>
                  )}
                />

                <Submit dataTest="CriarAula" className="" texto="Criar Aula" largura="12rem" />
                <p className="p-2 hover:underline text-[15px] border-t-2 border-gray-400">Etapa 1 de 2</p>
              </form>
            </Form>
          </ModalBase>
        </>
      );
    }
  }

}
