"use client";

import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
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
import ModalBase from "./modalBase";
import { Select, SelectTrigger, SelectContent, SelectGroup, SelectItem, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

export default function FormModalAula({ fecharModal, isOpen }) {

  const form = useForm({
    resolver: zodResolver(usuarioCreateSchema),
    defaultValues: {
      nome: "",
      matricula: "",
      senha: "",
      grupo_id: "",
      active: false
    },
  });

  const mutation = useMutation({
    mutationFn: async (data) => {
      const response = await fetchApi(
        process.env.NEXT_PUBLIC_API_URL + "usuario",
        "POST",
        { ...data, grupo_id: parseInt(data.grupo_id) },
        process.env.NEXT_PUBLIC_PROFESSOR_TOKEN
      );
      if (response.isError) {
        console.error("Erro ao criar usuário:", response.message);
        toast({
          title: "Erro ao criar usuário.",
          description: response.message,
          className: "bg-red-500 text-white text-xl",
        });
      } else {
        console.log("Usuário criado com sucesso:", response);
        toast({
          title: "Usuário criado com sucesso.",
          description: "",
          className: "bg-green-500 text-white text-xl",
        });
        form.reset();
        return response;
      }
    },
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <ModalBase isOpen={isOpen} onClose={fecharModal} title="Inserir novo usuário">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-6 flex flex-col items-center text-white"
        >
          <FormField
            control={form.control}
            name="nome"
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
                  Senha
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
            name="grupo_id"
            className="w-80"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm w-80">Grupo</FormLabel>
                <FormControl>
                  <Select onValueChange={field.onChange} value={field.value} className="w-80">
                    <SelectTrigger className="w-80 h-10">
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
  );
}