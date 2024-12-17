'use client';
import InputBusca from "@/components/InputBuscaPadrao";
import InputFiltro from "@/components/InputFiltroPadrao";
import CardModulo from "@/components/CardModulo";
import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";
import env from "dotenv";
import Header from "@/components/nav-menu";

env.config();

// Colocar esse env la no fetchApi
let route = process.env.NEXT_PUBLIC_API_URL;

export default function Modulos() {
    const { isLoading, error, data } = useQuery({
        queryKey: ["getModulos"],
        queryFn: async () => {
            const response = await fetchApi(route + "modulo");

            if (response.isError) {
                throw response.error;
            } else {
                return response;
            }
        },
        enabled: route ? true : false,
    });

    if (isLoading) return <span>Carregando...</span>;
    if (error) return <span>Ocorreu um erro: {error.message}</span>;

    return (
        <div className="flex flex-col gap-6 p-0">
            {/* Header */}
            <Header
                texto={{ nome1: "Módulos", nome2: "Usuários" }}
                link={{ n1: "/modulos", n2: "/usuarios" }}
                mainPage="nome1"
            />

            {/* Input de busca e filtro */}
            <div className="flex gap-4 items-center">
                <InputBusca />
                {/* <InputFiltro/> */}
                
            </div>

            {/* Lista de módulos */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-()">
                {data?.data?.map((modulo) => (
                    <CardModulo key={modulo.id} titulo={modulo.titulo} descricao={modulo.descricao} image={modulo.image} id={modulo.id}/>
                ))}
            </div>
        </div>
    );
}
