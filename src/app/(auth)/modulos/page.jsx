'use client';
import InputBusca from "@/components/InputBuscaPadrao";
import Footer from "@/components/Footer";
import InputFiltro, { ComboboxDemo } from "@/components/InputFiltroPadrao";
import CardModulo from "@/components/CardModulo";
import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";
import Header from "@/components/nav-menu";
import Submit from "@/components/Submit";
import { useRouter } from "next/navigation";
import VerificarPermissao from "@/components/VerificarPermissao";
import { useState } from "react";
import ModalAulaCarregando from "@/components/ModalAulaCarregando"; // Importe o componente de loading
import ErrorModal from "@/components/ErrorModal"; // Importe o componente de erro, se necessário

// Colocar esse env la no fetchApi
let route = process.env.NEXT_PUBLIC_API_URL;

export default function Modulos() {
    const [selectedFiltro, setSelectedFiltro] = useState("todos"); // Estado para armazenar o filtro selecionado
    const [busca, setBusca] = useState(""); // Estado para armazenar o valor da busca

    const { isLoading, error, data } = useQuery({
        queryKey: ["getModulos", selectedFiltro], // Adicione selectedFiltro como dependência da query
        queryFn: async () => {
            console.log(selectedFiltro)
            const response = await fetchApi(
                process.env.NEXT_PUBLIC_API_URL + "modulo",
                "GET",
                {},
                process.env.NEXT_PUBLIC_PROFESSOR_TOKEN
            );

            if (response.isError) {
                throw response.error;
            } else {
                // Filtra os módulos com base no filtro selecionado
                let filteredData = response.data;
                if (selectedFiltro === "projetos") {
                    filteredData = response.data.filter((modulo) => modulo.tipo === "projeto");
                } else if (selectedFiltro === "todos") {
                    filteredData = response.data; // Mostra todos os módulos
                } else if (selectedFiltro) {
                    filteredData = response.data.filter((modulo) => modulo.turma_id === selectedFiltro);
                }

                return { ...response, data: filteredData };
            }
        },
        enabled: route ? true : false,
    });

    const router = useRouter();

    // Verifica se há erro na resposta da API
    if (data && data.error) {
        return (
            <ErrorModal
                errorCode={data.code}
                errorMessage={data.errors[0].message}
            />
        );
    }

    // Exibe o componente de loading enquanto os dados estão sendo carregados
    if (isLoading) {
        return <ModalAulaCarregando modal={false} />; // Passar `modal={false}` para não exibir o modal lateral
    }

    // Exibe uma mensagem de erro caso ocorra um erro na requisição
    if (error) {
        return (
            <ErrorModal
                errorCode="500"
                errorMessage={error.message}
            />
        );
    }

    // Filtra os módulos com base no valor da busca e no filtro selecionado
    const modulosFiltrados = data?.data?.filter((modulo) => {
        // Aplica o filtro de busca (por título)
        const correspondeBusca = modulo.titulo.toLowerCase().includes(busca.toLowerCase());
        // Aplica o filtro selecionado (por tipo/turma)
        const correspondeFiltro = selectedFiltro === "todos" || 
                                 (selectedFiltro === "projetos" && modulo.tipo === "projeto") || 
                                 (selectedFiltro && modulo.turma_id === selectedFiltro);
        return correspondeBusca && correspondeFiltro;
    });

    return (
        <div className='min-h-screen flex flex-col'>
            <Header
                texto={{}}
                link={{}}
                mainPage="modulos"
            />
            <main className="flex-grow flex flex-col gap-6 p-4 items-center">
                <h1 className="text-4xl font-semibold pb-3 pt-3">Módulos</h1>

                {/* Header */}
                <div className="w-full max-w-7xl">
                    {/* Input de busca e filtro */}
                    <div className="flex gap-4 items-center mb-6 justify-between">
                        <div className="flex items-center gap-4">
                            <ComboboxDemo
                                onSelect={(selectedId) => {
                                    setSelectedFiltro(selectedId); // Atualiza o filtro selecionado
                                }}
                                valueSelect={selectedFiltro} // Passa o valor selecionado
                            />
                            <InputBusca
                                value={busca} // Passa o valor da busca
                                onChange={(e) => setBusca(e.target.value)} // Atualiza o valor da busca
                            />
                            <Submit texto={"Buscar"} largura="12rem"></Submit>
                        </div>

                        <div className="flex gap-4">
                            <VerificarPermissao rota="modulo" verbo="post">
                                <Submit
                                    texto={"Criar módulo"}
                                    dataTest={"criarModulo"}
                                    largura="7rem"
                                    onClick={() => { router.push("/modulos/cadastrar") }}
                                />
                            </VerificarPermissao>
                            <VerificarPermissao rota="modulo" verbo="put">
                                <Submit
                                    texto={"Gerenciar módulo"}
                                    dataTest={"gerenciarModulo"}
                                    largura="9rem"
                                    onClick={() => { router.push("/modulos/gerenciar") }}
                                />
                            </VerificarPermissao>
                        </div>
                    </div>

                    {/* Exibe a mensagem "Ops, sem conteúdo por aqui" se não houver módulos filtrados */}
                    {modulosFiltrados?.length === 0 ? (
                        <div className="flex items-center justify-center h-64">
                            <p className="text-2xl text-gray-500">Ops, sem conteúdo por aqui.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-14">
                            {modulosFiltrados?.map((modulo) => (
                                <CardModulo
                                    key={modulo.id}
                                    titulo={modulo.titulo}
                                    descricao={modulo.descricao}
                                    image={modulo.image}
                                    id={modulo.id}
                                    dataTest={`modulo-${modulo.id}`} // Adiciona um data-test para cada card
                                />
                            ))}
                        </div>
                    )}
                </div>
            </main>
            <Footer /> {/* Footer adicionado aqui */}
        </div>
    );
}