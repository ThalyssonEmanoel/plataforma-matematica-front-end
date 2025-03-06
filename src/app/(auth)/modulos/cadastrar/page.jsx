"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Header from "@/components/nav-menu";
import { fetchApi } from "@/utils/fetchApi";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { moduloSchema } from "../../../../schemas/moduloSchemas.js";
import React, { useEffect, useState } from "react";
import CardModulo from "@/components/CardModulo.jsx";
import { toast } from "@/hooks/use-toast.js";
import { getCookie } from "@/actions/handleCookie";

export default function ModulosCadastrar() {
  const [tokenAcess, setTokenAcess] = useState(null); // Estado para armazenar o token

  useEffect(() => {
    async function fetchToken() {
      const token = await getCookie("access_token");
      setTokenAcess(token);
    }
    fetchToken();
  }, []);

  const { isLoading, error, data } = useQuery({
    queryKey: ["repoData", tokenAcess],
    queryFn: async () => {
      if (!tokenAcess) return;
      const response = await fetchApi(
        process.env.NEXT_PUBLIC_API_URL + "modulo",
        "POST",
        {},
        tokenAcess
      );

      if (response.isError) {
        throw response;
      } else {
        return response;
      }
    },
    enabled: !!tokenAcess,
  });

  const form = useForm({
    resolver: zodResolver(moduloSchema),
    defaultValues: {
      titulo: "",
      descricao: "",
      imagem: null,
      turma_id: "",
    },
  });

  const { watch, setValue } = form;
  const moduleName = watch("titulo");
  const moduleDescription = watch("descricao");
  const imageCard = watch("imagem");

  async function onSubmit(data) {
    const formData = new FormData();
    formData.append("titulo", data.titulo);
    formData.append("descricao", data.descricao);
    formData.append("imagem", data.imagem);
    formData.append("turma_id", data.turma_id);

    try {
      const response = await fetchApi(
        process.env.NEXT_PUBLIC_API_URL + "modulo",
        "POST",
        formData,
        tokenAcess
      );

      if (response.isError) {
        console.error("Erro ao criar módulo:", response.message);
        toast({
          title: "Erro ao criar módulo.",
          description: response.message,
          className: "bg-red-500 text-white text-xl",
        });
      } else {
        console.log("Módulo criado com sucesso:", response);
        toast({
          title: "Módulo criado com sucesso.",
          description: "",
          className: "bg-green-500 text-white text-xl",
        });
        form.reset(); // Reset form inputs to default values
      }
    } catch (error) {
      console.error("Erro ao enviar dados:", error);
      toast({
        title: "Erro ao enviar dados.",
        description: error.message,
        className: "bg-red-500 text-white text-xl",
      });
    }
  }

  if (isLoading) {
    return (
      <main className="flex items-center justify-center h-screen">
        <div
          className="border-t-4 border-verde border-solid w-16 h-16 rounded-full animate-spin"
          data-test="spin-green-loding"
        ></div>
      </main>
    );
  }

  if (error) {
    return <span>Ocorreu um erro: {error.message}</span>;
  }

  return (
    <main className="flex flex-col font-varela h-screen">
      <Header
        texto={{
          nome1: "Criando Módulo",
        }}
        link={{
          n1: "/modulos/cadastrar",
        }}
        mainPage="nome1"
      />
      <div className="flex flex-row flex-grow">
        <div className="flex w-3/5 items-center justify-center flex-col">
          <div>
            <h1 className="mb-2">Exemplo pronto:</h1>
            <CardModulo
              titulo={moduleName || "Título do Módulo"}
              descricao={moduleDescription || "Descrição do módulo."}
              buttonActive={false}
              image={
                imageCard
                  ? URL.createObjectURL(imageCard)
                  : "/random_people.jpg"
              }
              dataTest="card-criar-modulo"
            />
          </div>
        </div>
        <div className="flex w-2/5 bg-neutral-800 text-white items-center justify-center border-t-4 border-zinc-400">
          <div className="w-1/2 flex flex-col items-center">
            <h1
              className="font-varela text-4xl text-center mb-10"
              data-test="titulo-criar-modulo"
            >
              Criar módulo
            </h1>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6 flex flex-col items-center"
              >
                <FormField
                  control={form.control}
                  name="titulo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg">Título</FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          className="w-96 placeholder:text-base"
                          placeholder="Ex: Equações fatoriais"
                          {...field}
                          data-test="input-titulo"
                        />
                      </FormControl>
                      <FormMessage data-test="msg-erro-titulo-cadastrar-modulo" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="descricao"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg">Descrição</FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          className="w-96 h-20 placeholder:text-base"
                          placeholder="Insira uma breve descrição aqui."
                          {...field}
                          data-test="input-descricao"
                        />
                      </FormControl>
                      <FormMessage data-test="msg-erro-descricao-cadastrar-modulo" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="imagem"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex items-center pb-5 pl-2">
                        <FormControl>
                          <Input
                            id="picture"
                            type="file"
                            onChange={(e) => field.onChange(e.target.files[0])}
                            data-test="input-imagem"
                          />
                        </FormControl>
                        <FormLabel className="ml-4 mt-10 text-lg">
                          Aperte o botão e insira uma imagem
                        </FormLabel>
                      </div>
                      <FormMessage
                        className="pl-4 mt-5"
                        data-test="msg-erro-imagem-cadastrar-modulo"
                      />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="turma_id"
                  render={({ field }) => (
                    <FormItem>
                      <Select
                        onValueChange={(value) => setValue("turma_id", value)}
                      >
                        <FormLabel className="text-base">
                          Relacionar ano
                        </FormLabel>
                        <SelectTrigger
                          className="w-[140px] mr-60 text-lg mb-2"
                          data-test="select-turma-id"
                        >
                          <SelectValue placeholder="Série" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="1" data-test="select-item-1">
                              1º Ano
                            </SelectItem>
                            <SelectItem value="2" data-test="select-item-2">
                              2º Ano
                            </SelectItem>
                            <SelectItem value="3" data-test="select-item-3">
                              3º Ano
                            </SelectItem>
                            <SelectItem value="4" data-test="select-item-4">
                              Graduação
                            </SelectItem>
                          </SelectGroup>
                        </SelectContent>
                        <FormMessage data-test="msg-erro-turma-cadastrar-modulo" />
                      </Select>
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="btn h-10 border border-cinza_c2 bg-verde rounded text-sm shadow-xl hover:text-white hover:bg-verde_escuro duration-300 w-60 text-black"
                  data-test="btn-criar-modulo"
                >
                  Criar
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </main>
  );
}
