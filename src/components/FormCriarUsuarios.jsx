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
import Image from "next/image";
import { showToast } from "@/utils/responseMenssage";
import { FormPostArquivos } from "./ui/formPostCSV";

export default function FormModalAula({ fecharModal, isOpen }) {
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
        { ...data, grupo_id: parseInt(data.grupo_id) },
        process.env.NEXT_PUBLIC_PROFESSOR_TOKEN
      );

      if (response.isError) {
        showToast(400, "usuário", response.message);
      } else {
        showToast(201, "Usuário");
        form.reset();
        return response;
      }
    },
  });

  const [isCSVModalOpen, setCSVModalOpen] = useState(false);

  const handleCSVUpload = async (event) => {
    const file = event.target.files[0];
    if (file && file.type === "text/csv") {
      const formData = new FormData();
      formData.append("file-csv", file);

      try {
        const response = await fetchApi(
          process.env.NEXT_PUBLIC_API_URL + "usuario/csv",
          "POST",
          formData,
          process.env.NEXT_PUBLIC_PROFESSOR_TOKEN
        );

        if (response.code === 201 || response.code === 200) {
          console.log("Usuários criados com sucesso:", response.code);
          showToast(201, "Usuários");
        } else if (response.code === 404) {
          showToast(400, "CSV", "Por favor, envie um arquivo CSV válido.");
        } else if (response.code === 500) {
          showToast(500, "CSV", "Erro interno no servidor ao processar arquivo CSV.");
        }
      } catch (error) {
        showToast(500, "CSV", "Erro ao processar o arquivo CSV.");
      }
    } else {
      showToast(400, "arquivo", "Por favor, envie um arquivo CSV válido.");
    }
  };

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
                      className="w-80 placeholder:text-base"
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
                      type="text"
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
              texto="Cadastrar"
              largura="12rem"
            />

            <label
              className="pt-4 flex items-center border-t-2 border-gray-400 cursor-pointer"
              onClick={() => setCSVModalOpen(true)}
            >
              <p className="p-2 hover:underline text-[15px]">Inserir alunos com CSV</p>
              <Image src="/editar-arquivo.png" alt="adicionar alunos" width={30} height={30} />
            </label>
          </form>
        </Form>
      </ModalBase>
      <ModalBase isOpen={isCSVModalOpen} onClose={() => setCSVModalOpen(false)} title="Inserir CSV">
        <FormPostArquivos  fecharModal={() => setCSVModalOpen(false)} />
      </ModalBase>
    </>
  );
}