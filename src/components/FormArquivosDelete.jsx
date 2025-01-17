"use client";

import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";

export default function FormArquivosDelete({ aula_id, tipoArquivo }) {
  const queryClient = useQueryClient();
 
  const { isLoading, error, data } = useQuery({
    queryKey: ["arquivosGet", aula_id],
    queryFn: async () => {
      const response = await fetchApi(
        process.env.NEXT_PUBLIC_API_URL + "arquivos?aula_id=" + aula_id,
        "GET",
        {},
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkYXRhIjp7Il9pZCI6Mn0sImlhdCI6MTczNDQ4NjI2MSwiZXhwIjoxNzQ3NDQ2MjYxfQ.R71ByTnt_3UbuPCnmHTM1Esxmd5cLDQk7cS9Zle8RQY"
      );
      if (response.isError) {
        throw response;
      }
      return response;
    },
  });

  const mutation = useMutation({
    mutationFn: async (arquivo_id) => {
      const response = await fetchApi(
        process.env.NEXT_PUBLIC_API_URL + "arquivos/" + arquivo_id,
        "DELETE",
        {},
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkYXRhIjp7Il9pZCI6Mn0sImlhdCI6MTczNDQ4NjI2MSwiZXhwIjoxNzQ3NDQ2MjYxfQ.R71ByTnt_3UbuPCnmHTM1Esxmd5cLDQk7cS9Zle8RQY"
      );
      if (response.isError) {
        throw response;
      }
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["arquivosGet", aula_id]);
    },
  });

  if (isLoading) return <div>Carregando...</div>;
  if (error) return <div>Erro ao carregar arquivos.</div>;
  if (!data.data) return 

  return (
    <>
      {data?.data
        .filter((file) => file.tipo === tipoArquivo)
        .map((file) => (
          <div key={file.id} className="flex items-center justify-start">
            <button
              type="button"
              onClick={() => mutation.mutate(file.id)}
              className="ml-2"
            >
              <img
                src="/lixeiraVermelha.png"
                alt="Remover arquivo"
                className="h-5 w-5"
              />
            </button>
            <span
              className="truncate max-w-[calc(100%-2rem)]"
              title={file.url.split("/")[2]}
            >
              {file.url.split("/")[2]}
            </span>
          </div>
        ))}
    </>
  );
  
}
