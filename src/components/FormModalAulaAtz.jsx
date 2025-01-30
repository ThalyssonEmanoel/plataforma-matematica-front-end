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
import ModalBase from "./modalBase";
import FormArquivosAtz from "./FormArquivosAtz";
import { useQueryClient } from "@tanstack/react-query";
import { Textarea } from "./ui/textarea";


export default function FormModalAulaAtz({ aula, modulo_id, fecharModal, isOpen }) {

  const queryClient = useQueryClient()

  const [dadosAtualizados, setDadosAtualizados] = useState(null);
  const [aulaAtualizada, setAulaAtualizada] = useState(false);

  const { isLoading, error, data } = useQuery({
    queryKey: ["aulaAtualizar", dadosAtualizados],
    queryFn: async () => {
      const response = await fetchApi(
        process.env.NEXT_PUBLIC_API_URL + "aula/" + aula.id,
        "PATCH",
        dadosAtualizados,
        process.env.NEXT_PUBLIC_PROFESSOR_TOKEN
      );
      if (response.isError) {
        throw response;
      } else {
        queryClient.invalidateQueries(["getAulaGerenciar"])
        fecharModal()
        return response;
      }
    },
    enabled: !!dadosAtualizados,
  });

  const form = useForm({
    resolver: zodResolver(aulaSchemaAtualizarCriar),
    defaultValues: {
      titulo: aula?.titulo || "",
      descricao: aula?.descricao || "",
      video: aula?.video || "",
    },
  });

  const onSubmit = (dataAtz) => {
    dataAtz["modulo_id"] = modulo_id
    setDadosAtualizados(dataAtz)
  };

  const modalArquivos = () => {
    setAulaAtualizada(aula)
  };

  if (aulaAtualizada) {
    return (
      <>
        <ModalBase
          isOpen={isOpen}
          onClose={fecharModal}
          title="Atualizar aula"
        >
          <FormArquivosAtz aula={aula} fecharModal={fecharModal} ></FormArquivosAtz>
        </ModalBase>
      </>
    )

  } else {
    return (
      <>
        <ModalBase
          isOpen={isOpen}
          onClose={fecharModal}
          title="Atualizar aula"
          newModal={modalArquivos}
          titulobutton={"Atualizar Arquivos"}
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
                        type="text"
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

              <Submit dataTest="buttonAtzAula" className="" texto="Atualizar Aula" largura="12rem" />
            </form>
          </Form>
        </ModalBase>
      </>
    );
  }

}
