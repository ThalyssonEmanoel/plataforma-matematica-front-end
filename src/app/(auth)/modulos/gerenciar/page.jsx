'use client';
import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";
import Header from "@/components/nav-menu";
import { ComboboxDemo } from "@/components/InputFiltroPadrao";
import { ComboboxDemoModulos } from "@/components/InputFiltroPadraoModulo";
import { useState } from "react";
import Button from "@/components/button";
import Image from "next/image";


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

        <div className="w-full max-w-7xl">
          <div className="flex gap-4 items-center mb-6 justify-between">
            <div className="flex items-center gap-4 w-1/2">
              <ComboboxDemo onSelect={(id) => setfiltroAno(id)} />
              <ComboboxDemoModulos frameworks={data ? getFrameworks() : []} onSelect={(id) => getModulo(id)} ></ComboboxDemoModulos>
            </div>
          </div>
        </div>
        {modulo &&
          <div>
            <h1>{modulo.titulo}</h1>
            <Button className="w-1/12" texto="Marcar como feito" largura="10rem" key={modulo.id}></Button>
            <p>{modulo.descricao}</p>
            <img
              key={modulo.id + "-image"}
              src={modulo.image}
              alt="Imagem do módulo"
              className="w-5/12 h-full object-cover"
            />
          </div>
        }
        {dataAula?.data?.map((aula) => (
          <div key={aula.id}> {/* Coloque o key no div mais externo */}
            <div>
              <p>{aula.titulo}</p>
            </div>
            <div>
              <button>
                <Image
                  src="/lapis.png"
                  alt="editar aula"
                  width={18}
                  height={18}
                />
              </button>
              <button>
                <Image
                  src="/lixeira.png"
                  alt="deletar aula"
                  width={18}
                  height={18}
                />
              </button>
            </div>
          </div>
        ))}

      </main>
    </>
  );
}
