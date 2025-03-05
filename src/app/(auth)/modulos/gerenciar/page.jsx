"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";
import Header from "@/components/nav-menu";
import { ComboboxDemo } from "@/components/InputFiltroPadrao";
import { ComboboxDemoModulos } from "@/components/InputFiltroPadraoModulo";
import { useState, useEffect } from "react";
import ModuloCard from "@/components/ModuloCard";
import ListAulas from "@/components/ListAulas";
import Footer from "@/components/Footer";
import { useSearchParams } from "next/navigation";
import { getCookie } from "@/actions/handleCookie";

export default function Modulos() {
  const searchParams = useSearchParams();
  const moduloId = searchParams.get('moduloId') || null;

  const [filtroAno, setfiltroAno] = useState(null);
  const [modulo, setmodulo] = useState(moduloId);
  const [page, setPage] = useState(1);
  const [tokenAcess, setTokenAcess] = useState(null); // Estado para armazenar o token
  const perPage = 10;

  useEffect(() => {
    async function fetchToken() {
      const token = await getCookie("access_token");
      setTokenAcess(token);
    }
    fetchToken();
  }, []);

  const { isLoading, error, data } = useQuery({
    queryKey: ["getModulosGerenciar", filtroAno, tokenAcess],
    queryFn: async () => {
      if (!tokenAcess) return;
      const response = await fetchApi(process.env.NEXT_PUBLIC_API_URL + "modulo?turma_id=" + filtroAno, "GET", {}, tokenAcess);
      console.log(filtroAno);
      return response;
    },
    enabled: !!filtroAno && !!tokenAcess,
  });

  const { isLoading: isLoadingAula, error: errorAula, data: dataAula } = useQuery({
    queryKey: ["getAulaGerenciar", modulo, page, tokenAcess],
    queryFn: async () => {
      if (!tokenAcess) return;
      const response = await fetchApi(`${process.env.NEXT_PUBLIC_API_URL}aula?modulo_id=${modulo}&page=${page}&perPage=${perPage}`, "GET", {}, tokenAcess);
      return response;
    },
    enabled: !!modulo && !!tokenAcess,
  });

  function getFrameworks() {
    return data?.data.map((linha) => ({
      value: linha.titulo,
      label: linha.titulo,
      id: linha.id,
    }));
  }

  function getModulo(id) {
    setmodulo(id);
  }

  if (isLoading) return <span>Carregando...</span>;
  if (error) return <span>Ocorreu um erro: {error.message}</span>;

  return (
    <>
      <div className='min-h-screen'>
        <Header
          texto={{ nome1: "Gerenciar modulo" }}
          link={{ n1: "/modulos/gerenciar" }}
          mainPage="nome1"
        />
        <main className="flex flex-col gap-6 p-4 items-center">
          <h1 className="text-4xl font-semibold pb-3 pt-3">Gerenciar Módulo</h1>
          <div className="w-full max-w-7xl pb-[100px]">
            <div className="flex gap-4 items-center mb-6 justify-between">
              <div className="flex items-center gap-4 w-1/2">
                <ComboboxDemo valueSelect={filtroAno} onSelect={(id) => setfiltroAno(id)} />
                <ComboboxDemoModulos frameworks={data ? getFrameworks() : []} onSelect={(id) => getModulo(id)} />
              </div>
            </div>
            <ModuloCard modulo_id={modulo} />
            <ListAulas
              modulo_id={modulo?.id}
              dataAula={dataAula}
              page={page}
              setPage={setPage}
              totalPages={dataAula?.data?.pagination?.totalPages || 1}
            />
          </div>
        </main>
      </div>
      <Footer /> {/* Footer adicionado aqui */}
    </>
  );
}
