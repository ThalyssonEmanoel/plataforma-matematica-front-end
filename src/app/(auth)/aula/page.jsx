'use client'

import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";
import { useSearchParams } from 'next/navigation'
import { useState, useEffect } from "react";
import React from "react";
import ReactPlayer from "react-player/youtube";
import ErrorModal from "@/components/ErrorModal";
import './../../../global.css';
import Header from "@/components/nav-menu";
import ModalLateralAulas from "@/components/ModalLateralAulas";
import InfoModal from "@/components/InfoModal";
import ModalAulaCarregando from "@/components/ModalAulaCarregando";
import DescricaoAula from "@/components/descricaoAula";


export default function Aula() {
  const [modal, setModal] = useState(true)
  const [indexAula, setIndex] = useState(0)
  const [dadosAulas, setDadosAulas] = useState(null)
  const [moduloId, setModuloId] = useState(null);

  // Verifique se o código está rodando no lado do cliente
  useEffect(() => {
    const searchParams = useSearchParams();
    const modulo_id = searchParams.get('modulo_id');
    setModuloId(modulo_id);
  }, []);

  const { isLoading, error, data } = useQuery({
    queryKey: ['aulasConteudoGet'],
    queryFn: async () => {
      const response = await fetchApi(
        process.env.NEXT_PUBLIC_API_URL + 'aula?perPage=1000&aluno_id=3&modulo_id=' + modulo_id,
        "GET",
        { aulo_id: 3 },
        process.env.NEXT_PUBLIC_PROFESSOR_TOKEN
      );
      setDadosAulas(response.data.aulas)
      console.log(response)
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
        process.env.NEXT_PUBLIC_PROFESSOR_TOKEN
      );
      return response;

    },
    enabled: !isLoading
  })

  if (data && data.error) {
    return (
      <ErrorModal
        errorCode={data.code}
        errorMessage={data.errors[0].message}
      />
    )
  }

  if (dataArquivos && dataArquivos.error) {
    return (
      <ErrorModal
        errorCode={dataArquivos.code}
        errorMessage={dataArquivos.errors[0].message}
      />
    )
  }

  if (data?.data.aulas == null & !isLoading) {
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
        ></Header>
        <InfoModal></InfoModal>
      </>
    )
  }

  if (isLoading || isLoadingArquivos) {
    return (
      <ModalAulaCarregando modal={modal}></ModalAulaCarregando>
    )
  }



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
        mainPage="nome3">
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

          <DescricaoAula
            dadosAulas={dadosAulas}
            data={data}
            dataArquivos={dataArquivos}
            modal={modal}
            indexAula={indexAula}>
          </DescricaoAula>
        </div>

        <ModalLateralAulas
          setModal={setModal}
          dadosAulas={dadosAulas}
          setIndex={setIndex}
          modal={modal}
          indexAula={indexAula}
          feitas={data.data.feitas}>
        </ModalLateralAulas>
      </main>
    </>
  )
}
