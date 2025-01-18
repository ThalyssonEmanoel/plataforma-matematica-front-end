'use client'

import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";
import { useSearchParams } from 'next/navigation'
import { useState } from "react";
import React from "react";
import ReactPlayer from "react-player/youtube";
import Button from "@/components/button";
import Image from "next/image";
import ErrorModal from "@/components/ErrorModal";
import './../../../global.css';
import Header from "@/components/nav-menu";
import ModalLateralAulas from "@/components/ModalLateralAulas";
import FinalizarAula from "@/components/finalizarAula";

function baixarArquivo(url) {
  window.open(`/api/arquivo?path=${encodeURIComponent(url)}`, '_blank');
};

export default function Aula() {
  const [modal, setModal] = useState(true)
  const [indexAula, setIndex] = useState(0)
  const [dadosAulas, setDadosAulas] = useState(0)

  const searchParams = useSearchParams()
  const modulo_id = searchParams.get('modulo_id')

  const { isLoading, error, data } = useQuery({
    queryKey: ['aulasConteudoGet'],
    queryFn: async () => {
      const response = await fetchApi(
        process.env.NEXT_PUBLIC_API_URL + 'aula?perPage=1000&aluno_id=3&modulo_id=' + modulo_id,
        "GET",
        {aulo_id:3},
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkYXRhIjp7Il9pZCI6Mn0sImlhdCI6MTczNDQ4NjI2MSwiZXhwIjoxNzQ3NDQ2MjYxfQ.R71ByTnt_3UbuPCnmHTM1Esxmd5cLDQk7cS9Zle8RQY"
      );
      console.log(response)
      setDadosAulas((response.data.aulas))

      return response;
    },
  })

  const { isLoading: isLoadingArquivos, error: errorArquivos, data: dataArquivos } = useQuery({

    queryKey: ['arquivosData', indexAula],
    queryFn: async () => {
      const response = await fetchApi(
        process.env.NEXT_PUBLIC_API_URL + 'arquivos?aula_id=' + dadosAulas[indexAula].id,
        "GET",
        {},
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkYXRhIjp7Il9pZCI6Mn0sImlhdCI6MTczNDQ4NjI2MSwiZXhwIjoxNzQ3NDQ2MjYxfQ.R71ByTnt_3UbuPCnmHTM1Esxmd5cLDQk7cS9Zle8RQY"
      );
      console.log("acessou")
      return response;

    },
    enabled: !isLoading
  })

  if (data && data.isError) {

    return (
      <ErrorModal
        errorCode={data.code}
        errorMessage={data.error[0].message}
      />
    )
  }

  if (dataArquivos && dataArquivos.isError) {
    return (
      <ErrorModal
        errorCode={dataArquivos.code}
        errorMessage={dataArquivos.error[0].message}
      />
    )
  }

  if (dataArquivos && dataArquivos.isError || data && data.isError) {
    return (
      <ErrorModal
        errorCode="500"
        errorMessage="Ocorreu um erro interno."
      />
    )
  }

  if (isLoading || isLoadingArquivos) {
    return (
      <main>
        <div className={modal ? "w-3/4 overflow-hidden" : "w-full"}>
          <div className="flex items-center justify-center h-screen">
            <div className="border-t-4 border-verde border-solid w-16 h-16 rounded-full animate-spin"></div>
          </div>
        </div>
        <div className={`fixed top-0 right-0 h-screen w-1/4 bg-white border-l-2 border-gray-200 shadow-lg z-50 ${modal ? "block" : "hidden"}`}>
          <div className="flex items-center justify-between p-9 border-cinza_c2 border-b-2">
          </div>
          <div className="flex items-center justify-center h-screen">
            <div className="border-t-4 border-verde border-solid w-16 h-16 rounded-full animate-spin"></div>
          </div>
        </div>
      </main>
    )
  }

  const nextAula = () => {
    if (dadosAulas && indexAula < dadosAulas.length - 1) {
      setIndex(indexAula + 1);
    }
  };

  return (
    <>
      <Header
        texto={{
          nome1: "Módulos",
          nome2: "Usuários",
          nome3: "Conteúdo"
        }}
        link={{
          n1: "/modulos",
          n2: "/usuarios",
          n3: "/aula?modulo_id=2"
        }}
        mainPage="nome3"
      >

      </Header>
      <main className="flex w-full overflow-hidden">
        <div className={`mb-20 ${modal ? "w-3/4 overflow-hidden" : "w-full"}`}>
          <div className="flex flex-col gap-4">
            <ReactPlayer
              url={(dadosAulas[indexAula].video).split('&list=')[0]}
              controls
              width="100%"
              height="700px"
              data-test="aula-videoPlayer"
            />
          </div>
          <div className={modal ? "p-3" : "w-full flex items-center justify-center"}>
            <div className={modal ? "" : "w-9/12"}>
              <div className="flex items-center justify-between p-3" data-test="aula-cabecalho" >
                <h1 className="w-full text-center text-2xl" data-test="aula-titulo">{dadosAulas && dadosAulas[indexAula].titulo}</h1>
                <FinalizarAula aula_id={dadosAulas[indexAula].id} feitas={data.data.feitas} ></FinalizarAula>
              </div>

              <p className="text-justify p-3" data-test="aula-descricao">{dadosAulas && dadosAulas[indexAula].descricao}</p>

              <div>
                <h2 className="pl-3 text-xl">Conteúdo em arquivo</h2>
                {dataArquivos && dataArquivos.data?.map((arquivo, index) => {
                  if (arquivo.tipo == "conteudo") {
                    return (
                      <div key={arquivo.url} className="flex items-center p-3">
                        <Image
                          src="/pdf-image.png"
                          alt="imagem se um pdf."
                          width={24}
                          height={24}
                        />
                        <button type="button" onClick={() => baixarArquivo(arquivo.url)} className="pl-2 text-sm" data-test={"aula-conteudo-" + index}>
                          {arquivo.url.split('/').pop()}
                        </button>
                      </div>
                    );
                  }
                  return null
                })}
                <h3 className="pt-3 pl-3">Gabarito</h3>
                {dataArquivos && dataArquivos.data?.map((arquivo, index) => {
                  if (arquivo.tipo == "gabarito") {
                    return (
                      <div key={arquivo.url} className="flex items-center p-3">
                        <Image
                          src="/pdf-image.png"
                          alt="imagem se um pdf."
                          width={24}
                          height={24}
                        />
                        <button type="button" onClick={() => baixarArquivo(arquivo.url)} className="pl-2 text-sm" data-test={"aula-gabarito-" + index}>
                          {arquivo.url.split('/').pop()}
                        </button>
                      </div>
                    );
                  }
                  return null
                })}
              </div>
            </div>
          </div>
        </div>
        <ModalLateralAulas setModal={setModal} dadosAulas={dadosAulas} setIndex={setIndex} modal={modal} indexAula={indexAula} feitas={data.data.feitas}></ModalLateralAulas>
      </main>
    </>
  )
}
