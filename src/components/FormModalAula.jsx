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
import { usuarioCreateSchema } from "../schemas/usuarioSchema.js";
import FormPostArquivos from "./FormPostArquivos";
import ModalBase from "./modalBase";
import { useQueryClient } from "@tanstack/react-query";
import { Textarea } from "./ui/textarea";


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
    resolver: zodResolver(usuarioCreateSchema),
    defaultValues: {
      Nome: "",
      matricula: "",
      grupo: "",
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
                  name="Nome"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm">Nome</FormLabel>
                      <FormControl>
                        <Input
                          data-test="inputNome"
                          type="text"
                          className="w-80"
                          value={field.value}
                          placeholder="Ex: Equações fatoriais"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage data-test="errorNome"/>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="matricula"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base">Matrícula</FormLabel>
                      <FormControl>
                        <Textarea
                          data-test="inputMatricula"
                          className="w-80 h-20"
                          placeholder="Insira uma breve descrição aqui."
                          {...field}
                        />
                      </FormControl>
                      <FormMessage data-test="errorMatricula"/>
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
              </form>
            </Form>
          </ModalBase>
        </>
      );
    }
  }

}
