"use client";

import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import Submit from "../Submit";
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
import { usuarioCreateSchema } from "../../schemas/usuarioSchema";
import ModalBase from "../modalBase";
import { Select, SelectTrigger, SelectContent, SelectGroup, SelectItem, SelectValue } from "@/components/ui/select";
import Image from "next/image";
import { showToast } from "@/utils/responseMenssage";
import { FormPostCSV } from "./formPostCSV";

export default function FormModalUsuario({ fecharModal, isOpen }) {
  const form = useForm({
    resolver: zodResolver(usuarioCreateSchema),
    defaultValues: {
      nome: "",
      matricula: "",
      senha: "",
      grupo_id: "",
      active: true
    },
  });

  const mutation = useMutation({
    mutationFn: async (data) => {
      const response = await fetchApi(
        process.env.NEXT_PUBLIC_API_URL + "usuario",
        "POST",
        { ...data, grupo_id: parseInt(data.grupo_id) }
      );

      if (response.isError) {
        showToast(400, "usuário", response.message);
      } else {
        showToast(201, "Usuário");
        form.reset();
        fecharModal();
        return response;
      }
    },
  });

  const [isCSVModalOpen, setCSVModalOpen] = useState(false);

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <>
      <ModalBase isOpen={isOpen} onClose={fecharModal} title="Cadastrar novo usuário">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-6 flex flex-col items-center text-white"
            data-test="formCriarUsuario"
          >
            <FormField
              control={form.control}
              name="nome"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm" data-test="labelNome">Nome</FormLabel>
                  <FormControl>
                    <Input
                      data-test="inputNome"
                      type="text"
                      className="w-80 placeholder:text-base"
                      value={field.value}
                      placeholder="Ex: Sidney Magal"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage data-test="erroNome" />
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
                      className="w-80 placeholder:text-base"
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
                      type="password"
                      className="w-80 placeholder:text-base"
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
                <FormItem data-test="selectGroup">
                  <FormLabel className="text-sm w-80">Grupo</FormLabel>
                  <FormControl>
                    <Select onValueChange={field.onChange} value={field.value} className="w-80">
                      <SelectTrigger className="w-80 h-10" >
                        <SelectValue placeholder="Selecione um grupo" />
                      </SelectTrigger>
                      <SelectContent className="w-80">
                        <SelectGroup data-test="select-item-1">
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
              dataTest="cadastrarUsuarioModal"
              texto="Cadastrar"
              largura="12rem"
            />

            <label
              className="pt-4 flex items-center border-t-2 border-gray-400 cursor-pointer"
              onClick={() => setCSVModalOpen(true)}
              data-test="labelCadastrarCSV"
            >
              <p className="p-2 hover:underline text-[15px]">Cadastrar alunos com CSV</p>
              <Image src="/editar-arquivo.png" alt="adicionar alunos" width={30} height={30} />
            </label>
          </form>
        </Form>
      </ModalBase>
      <ModalBase isOpen={isCSVModalOpen} onClose={() => setCSVModalOpen(false)} title="Inserir CSV">
        <FormPostCSV fecharModal={() => setCSVModalOpen(false)} />
      </ModalBase>
    </>
  );
}