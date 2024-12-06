'use client'

import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";
import { useSearchParams } from 'next/navigation'
import { useState } from "react";
import ReactPlayer from 'react-player';
import env from "dotenv"
import Button from "@/components/button";
import Image from "next/image";

env.config();

function baixarArquivo(url) {
  window.open(`/api/arquivo?path=${encodeURIComponent(url)}`, '_blank');
};

export default function Aula() {
  const [index, setIndex] = useState(0)

  const searchParams = useSearchParams()
  const modulo_id = searchParams.get('modulo_id')

  const { isLoading, error, data } = useQuery({
    queryKey: ['repoData'],
    queryFn: async () => {
      const response = await fetchApi(process.env.NEXT_PUBLIC_API_URL + 'aula?modulo_id=' + modulo_id)

      console.log(data)
      if (response.isError) {
        throw response;
      } else {
        return response;
      }
    },
  })

  const { isLoading: isLoadingArquivos, error: errorArquivos, data: dataArquivos } = useQuery({
    queryKey: ['arquivosData', index],
    queryFn: async () => {
      const response = await fetchApi(process.env.NEXT_PUBLIC_API_URL + 'arquivos?aula_id=3');

      if (response.isError) {
        throw response;
      } else {
        return response;
      }
    },
  });

  if (isLoading) return <span>Carregando...</span>

  if (error) return <span>Ocorreu um erro: {error.message}</span>

  const nextAula = () => {
    if (data && index < data.data.data.length - 1) {
      setIndex(index + 1);  // Atualiza o índice para o próximo
    }
  };

  return (
    <main className="flex w-full">
      {/* Primeira div - Video (80% da tela) */}
      <div className="w-9/12">
        <div className="flex flex-col gap-4">
          <div>
            <ReactPlayer
              url={data && data.data.data[index].video}
              controls
              width="100%"
              height="800px"
            />
          </div>
        </div>

        <Button texto="Finalizar" largura="10rem" onClick={nextAula}></Button>

        <div>
          <h1>{data && data.data.data[index].titulo}</h1>
          <p>{data && data.data.data[index].descricao}</p>
        </div>

        <div>
          <h2>Conteúdo em arquivo</h2>

          {dataArquivos && dataArquivos.data.data?.map((arquivo) => {
            if (arquivo.tipo == "conteúdo") {
              return (
                <div key={arquivo.url}>
                  <Image
                    src="/pdf-image.png"
                    alt="imagem se um pdf."
                    width={24}
                    height={24}
                  />
                  <button type="button" onClick={() => baixarArquivo(arquivo.url)}>
                    {arquivo.url.split('/').pop()}
                  </button>
                </div>
              );
            }
            return null
          })}

          <h3>Gabarito</h3>

          {dataArquivos && dataArquivos.data.data?.map((arquivo) => {
            if (arquivo.tipo == "gabarito") {
              return (
                <div key={arquivo.url}>
                  <Image
                    src="/pdf-image.png"
                    alt="imagem se um pdf."
                    width={24}
                    height={24}
                  />
                  <button type="button" onClick={() => baixarArquivo(arquivo.url)}>
                    {arquivo.url.split('/').pop()}
                  </button>
                </div>
              );
            }
            return null
          })}
        </div>
      </div>

      {/* Segunda div - Conteúdo do módulo (20% da tela) */}
      <div className="w-3/12 border-l-2 border-cinza_c2">
        <div className="flex items-center justify-between p-5 border-cinza_c2 border-b-2">
          <p>Conteúdo do Modulo</p>
          <Image
            className="mr-5"
            src="/x.png"
            alt="imagem se um pdf."
            width={18}
            height={18}
          />
        </div>
        {data && data.data.data?.map((aula, index) => {
          return (
            <div className="flex items-center justify-start p-3" key={index}>
              {/* Imagem à esquerda */}
              <Image
                src="/check.png"
                alt="imagem se um pdf."
                width={18}
                height={18}
              />

              {/* Título à direita da imagem */}
              <button className="ml-3 text-left pb-3" onClick={() => { setIndex(index) }}>
                {aula.titulo}
              </button>
            </div>
          );
        })}
      </div>
    </main>

  )
}