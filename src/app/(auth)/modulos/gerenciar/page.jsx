'use client';
import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";
import Header from "@/components/nav-menu";
import { ComboboxDemo } from "@/components/InputFiltroPadrao";
import { ComboboxDemoModulos } from "@/components/InputFiltroPadraoModulo";
import { useState } from "react";
import Button from "@/components/button";
import Image from "next/image";
import CardModulo from "@/components/CardModulo";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";


export default function Modulos() {

  const [filtroAno, setfiltroAno] = useState(null);
  const [modulo, setmodulo] = useState(null);

  const { isLoading, error, data } = useQuery({
    queryKey: ["getModulosGerenciar", filtroAno],
    queryFn: async () => {
      const response = await fetchApi(process.env.NEXT_PUBLIC_API_URL + "modulo?turma_id=" + filtroAno);

      return response;

    },
    enabled: !!filtroAno,
  })

  const { isLoading: isLoadingAula, error: errorAula, data: dataAula } = useQuery({
    queryKey: ["getModulosGerenciar", modulo],
    queryFn: async () => {
      const response = await fetchApi(process.env.NEXT_PUBLIC_API_URL + "aula?modulo_id=" + modulo.id);
      console.log(response)
      return response;

    },
    enabled: !!modulo,
  })

  function getFrameworks() {
    let frameworks = []

    for (const linha of data.data) {
      frameworks.push({
        value: linha.titulo,
        label: linha.titulo,
        id: linha.id
      })
    }
    return frameworks
  }

  function getModulo(id) {
    for (const linha of data.data) {
      if (linha.id == id) {
        setmodulo(linha)
      }
    }
  }

  if (isLoading) return <span>Carregando...</span>;
  if (error) return <span>Ocorreu um erro: {error.message}</span>;

  return (
    <>
      <Header
        texto={{ nome1: "Módulos", nome2: "Usuários", nome3: "Gerenciar modulo" }}
        link={{ n1: "/modulos", n2: "/usuarios", n3: "/modulos/gerenciar" }}
        mainPage="nome3"
      />
      <main className="flex flex-col gap-6 p-4 items-center">

        <h1 className="text-4xl font-semibold pb-3 pt-3">Gerenciar modulo</h1>

        <div className="w-full max-w-7xl pb-[100px]">
          <div className="flex gap-4 items-center mb-6 justify-between">
            <div className="flex items-center gap-4 w-1/2">
              <ComboboxDemo onSelect={(id) => setfiltroAno(id)} />
              <ComboboxDemoModulos frameworks={data ? getFrameworks() : []} onSelect={(id) => getModulo(id)} ></ComboboxDemoModulos>
            </div>
          </div>

          {modulo &&
            <div>
              <div className="border-t-2 p-3">
                <div className="w-full flex items-center justify-end ">
                  <Button texto="Atualizar Modulo" largura="8rem" key={modulo.id}></Button>
                </div>
                <div className="w-full pb-4">
                  <h2 className="text-center text-2xl">Modulo de {modulo.titulo}</h2>
                </div>
                <div className="w-full flex items-center justify-center" >
                  <CardModulo key={modulo.id} titulo={modulo.titulo} descricao={modulo.descricao} image={modulo.image} id={modulo.id} />
                </div>
              </div>
              <div className="border-t-2 p-3 mt-6">
                <div className="w-full flex items-center justify-end ">
                  <Button className="w-1/12" texto="Criar Aula" largura="6rem" key={modulo.id + "-criar-aula"} ></Button>
                </div>
                <div className="w-full pb-4">
                  <h2 className="text-center text-2xl">Aulas do Modulo</h2>
                </div>
              </div>
            </div>
          }
          <div className="w-full flex items-center justify-center">
            <div className="w-7/12">

              {dataAula?.data?.map((aula) => (
                <div key={aula.id} className="flex items-center justify-between p-3 border-b-2">
                  <div>
                    <p className="text-xl">{aula.titulo}</p>
                  </div>
                  <div className="flex gap-2">
                    <button>
                      <Image
                        src="/lapis.png"
                        alt="editar aula"
                        width={25}
                        height={25}
                      />
                    </button>
                    <button>
                      <Image
                        src="/lixeira.png"
                        alt="deletar aula"
                        width={28}
                        height={28}
                      />
                    </button>
                  </div>
                </div>
              ))}
              { dataAula &&
                <Pagination className={"mt-4"}>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious href="#" />
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationLink href="#">1</PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationEllipsis />
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationNext href="#" />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              }
            </div>
          </div>
        </div>

      </main>
    </>
  );
}
