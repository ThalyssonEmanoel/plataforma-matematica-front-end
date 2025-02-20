import React, { useState, useEffect } from "react";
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
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { fetchApi } from "@/utils/fetchApi";
import { moduloSchema } from "../schemas/moduloSchemas";
import { useQueryClient } from "@tanstack/react-query";
import { Textarea } from "./ui/textarea";

export default function FormAtzModulo({ modulo, fecharModal }) {
  const queryClient = useQueryClient();
  const [dadosAtualizados, setDadosAtualizados] = useState(null);
  const [imagemInicial, setImagemInicial] = useState(null);

  useEffect(() => {
    if (modulo?.image) {
      fetch(modulo.image)
        .then((res) => res.blob())
        .then((blob) => {
          const file = new File([blob], "imagem-atual.jpg", { type: blob.type });
          setImagemInicial(file);
          form.setValue("imagem", file);
        })
        .catch((err) => console.error("Erro ao carregar imagem:", err));
    }
  }, [modulo?.image]);

  const { isLoading, error, data } = useQuery({
    queryKey: ["modulosAtualizar", dadosAtualizados],
    queryFn: async () => {
      const response = await fetchApi(
        process.env.NEXT_PUBLIC_API_URL + "modulo/" + modulo.id,
        "PATCH",
        dadosAtualizados,
        process.env.NEXT_PUBLIC_PROFESSOR_TOKEN
      );
      if (response.isError) {
        throw response;
      } else {
        queryClient.invalidateQueries(["getModulosid"]);
        fecharModal();
        return response;
      }
    },
    enabled: !!dadosAtualizados,
  });

  const form = useForm({
    resolver: zodResolver(moduloSchema),
    defaultValues: {
      titulo: modulo?.titulo || "",
      descricao: modulo?.descricao || "",
      imagem: null,
      turma_id: modulo?.turma_id || "",
    },
  });

  const { setValue } = form;

  const onSubmit = (data) => {
    const formData = new FormData();
    formData.append("titulo", data.titulo);
    formData.append("descricao", data.descricao);
    formData.append("turma_id", data.turma_id);

    if (data.imagem instanceof File) {
      formData.append("imagem", data.imagem);
    }

    console.log(formData)

    setDadosAtualizados(formData);
  };

  return (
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
              <FormMessage data-test="errorTitulo" />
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
                  className="w-80 h-15"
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
          name="imagem"
          render={({ field }) => {
            const [fileName, setFileName] = useState(imagemInicial?.name || "Aperte o botão e insira uma imagem");

            const handleFileChange = (e) => {
              const file = e.target.files[0];
              setFileName(file ? file.name : "Aperte o botão e insira uma imagem");
              field.onChange(file);
            };

            return (
              <FormItem>
                <div className="flex items-center justify-start w-80 pb-5 pl-2">
                  <FormControl>
                    <Input
                      id="picture"
                      type="file"
                      onChange={handleFileChange}
                      defaultValue={imagemInicial || ""}
                    />
                  </FormControl>
                  <FormLabel className="ml-4 mt-10 text-base">{fileName}</FormLabel>
                </div>
                <FormMessage className="pl-4 mt-5" data-test="errorImagem"/>
              </FormItem>
            );
          }}
        />

        <FormField
          control={form.control}
          name="turma_id"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center justify-start w-80 pb-5 pl-2">
                <div>
                  <Select onValueChange={(value) => setValue("turma_id", value)}>
                    <FormLabel className="text-sm">Selecionar Série</FormLabel>
                    <SelectTrigger data-test="inputAno" className="w-[130px] mr-64 text-base mb-2">
                      <SelectValue placeholder="Série" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem data-test="inputAno-1" value="1">1º Ano</SelectItem>
                        <SelectItem data-test="inputAno-2" value="2">2º Ano</SelectItem>
                        <SelectItem data-test="inputAno-3" value="3">3º Ano</SelectItem>
                        <SelectItem data-test="inputAno-4" value="4">Graduação</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                    <FormMessage data-test="errorSerie" />
                  </Select>
                </div>
              </div>
            </FormItem>
          )}
        />

        <Submit dataTest="buttonAtualizarModulo" className="" texto="Atualizar" largura="12rem" />
      </form>
    </Form>
  );
}
