'use client'

import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";
import { useSearchParams } from 'next/navigation'
import { useState } from "react";
import ReactPlayer from 'react-player';
import env from "dotenv"
import Button from "@/components/button";

env.config();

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
    <main>
      {console.log(data && data)}
      {console.log(dataArquivos && dataArquivos)}

      <div>
        <div className="flex flex-col gap-4">
          <div>
            <h1>Reprodutor de Vídeo</h1>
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
              return <p key={arquivo.url}>{arquivo.url.split('/').pop()}</p>;
            }
            return null
          })}

          <h3>Gabarito</h3>

          {dataArquivos && dataArquivos.data.data?.map((arquivo) => {
            if (arquivo.tipo == "gabarito") {
              return <p key={arquivo.url}>{arquivo.url.split('/').pop()}</p>;
            }
            return null
          })}

        </div>
      </div>

      <div>
        <p>Conteúdo do Modulo</p>
        {data && data.data.data?.map((aula, index) => {
          return <button key={index} onClick={() => {setIndex(index)}}>{aula.titulo}</button>
        })}
      </div>


    </main>
  )
}