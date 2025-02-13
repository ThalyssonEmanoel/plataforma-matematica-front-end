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
import { usuarioCreateSchema } from "../schemas/usuarioSchema";
import FormPostArquivos from "./FormPostArquivos";
import ModalBase from "./modalBase";
import { useQueryClient } from "@tanstack/react-query";
import { Textarea } from "./ui/textarea";
import { Select, SelectTrigger, SelectContent, SelectGroup, SelectItem, SelectValue } from "@/components/ui/select";

export default function FormModalAula({ modulo_id, fecharModal, isOpen }) {
  const queryClient = useQueryClient();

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
        queryClient.invalidateQueries(["getAulaGerenciar"]);
        setAulaCriada(response);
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
      senha: "",
      grupo: ""
    },
  });

  const onSubmit = (dataForm) => {
    dataForm["modulo_id"] = modulo_id;
    setDadosForm(dataForm);
  };

  {
      return (
        <>
          <ModalBase isOpen={isOpen} onClose={fecharModal} title="Inserir novo usuário">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6 flex flex-col items-center text-white"
              >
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
                          placeholder="Ex: Sidney Magal"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage data-test="errorNome" />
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
                        <Input
                          data-test="inputMatricula"
                          type="text"
                          className="w-80"
                          value={field.value}
                          placeholder="Ex: 1234567890123"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage data-test="errorMatricula" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="senha"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm">
                        Senha padrão
                      </FormLabel>
                      <FormControl>
                        <Input
                          data-test="inputSenha"
                          type="text"
                          className="w-80"
                          value={field.value}
                          placeholder="Ex: ALUNO1"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage data-test="errorSenha" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="grupo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm">Grupo</FormLabel>
                      <FormControl>
                        <Select onValueChange={field.onChange} value={field.value} className="w-80">
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione um grupo" />
                          </SelectTrigger>
                          <SelectContent className="w-80">
                            <SelectGroup>
                              <SelectItem value="1" data-test="select-item-1">
                                Aluno
                              </SelectItem>
                              <SelectItem value="2" data-test="select-item-2">
                                Professor
                              </SelectItem>
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage data-test="errorGrupo" />
                    </FormItem>
                  )}
                />

                <Submit
                  dataTest="CriarUsuario"
                  className=""
                  texto="Criar Usuário"
                  largura="12rem"
                />
              </form>
            </Form>
          </ModalBase>
        </>
      );
  }
}