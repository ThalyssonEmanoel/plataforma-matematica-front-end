'use client';
import InputBusca from "@/components/InputBuscaPadrao";
import InputFiltro, { ComboboxDemo } from "@/components/InputFiltroPadrao";
import CardModulo from "@/components/CardModulo";
import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";
import Header from "@/components/nav-menu";
import Submit from "@/components/Submit";
import { useRouter } from "next/navigation";
import Footer from "@/components/Footer";
import VerificarPermissao from "@/components/VerificarPermissao";
import { useState } from "react"; // Importe o useState

// Colocar esse env la no fetchApi
let route = process.env.NEXT_PUBLIC_API_URL;

export default function Modulos() {
    const [selectedTurma, setSelectedTurma] = useState(""); // Estado para armazenar a turma selecionada
    const { isLoading, error, data } = useQuery({
        queryKey: ["getModulos", selectedTurma], // Adicione selectedTurma como dependência da query
        queryFn: async () => {
            const response = await fetchApi(
                process.env.NEXT_PUBLIC_API_URL + "modulo",
                "GET",
                {},
                process.env.NEXT_PUBLIC_PROFESSOR_TOKEN
            );

            if (response.isError) {
                throw response.error;
            } else {
                // Filtra os módulos com base na turma selecionada
                const filteredData = selectedTurma
                    ? response.data.filter((modulo) => modulo.turma === selectedTurma)
                    : response.data;
                return { ...response, data: filteredData };
            }
        },
        enabled: route ? true : false,
    });

    const router = useRouter();

    if (isLoading) return <span>Carregando...</span>;
    if (error) return <span>Ocorreu um erro: {error.message}</span>;

    return (
        <>
            <Header
                texto={{}}
                link={{}}
                mainPage="modulos"
            />
            <main className="flex flex-col gap-6 p-4 items-center">

                <h1 className="text-4xl font-semibold pb-3 pt-3">Módulos</h1>

                {/* Header */}
                <div className="w-full max-w-7xl">
                    {/* Input de busca e filtro */}
                    <div className="flex gap-4 items-center mb-6 justify-between">
                        <div className="flex items-center gap-4">
                            <ComboboxDemo
                                onSelect={(selectedNome) => {
                                    setSelectedTurma(selectedNome); // Atualiza a turma selecionada
                                }}
                                valueSelect={selectedTurma} // Passa o valor selecionado
                            />
                            <InputBusca />
                            <Submit texto={"Buscar"} largura="12rem"></Submit>
                        </div>

                        <div className="flex gap-4">
                            <VerificarPermissao rota="modulo" verbo="post">
                                <Submit
                                    texto={"Criar modulo"}
                                    dataTest={"criarModulo"}
                                    largura="7rem"
                                    onClick={() => { router.push("/modulos/cadastrar") }}
                                />
                            </VerificarPermissao>
                            <VerificarPermissao rota="modulo" verbo="put">
                                <Submit
                                    texto={"Gerenciar modulo"}
                                    dataTest={"gerenciarModulo"}
                                    largura="9rem"
                                />
                            </VerificarPermissao>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-14">
                        {data?.data?.map((modulo) => (
                            <CardModulo
                                key={modulo.id}
                                titulo={modulo.titulo}
                                descricao={modulo.descricao}
                                image={modulo.image}
                                id={modulo.id}
                            />
                        ))}
                    </div>
                </div>
            </main>
            <Footer /> {/* Footer adicionado aqui */}
        </>
    );
}