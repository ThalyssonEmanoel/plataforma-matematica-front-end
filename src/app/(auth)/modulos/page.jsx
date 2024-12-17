'use client'
import InputBusca from "@/components/InputBuscaPadrao";
import InputFiltro from "@/components/InputFiltroPadrao";
import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";
import env from "dotenv"
import Header from "@/components/nav-menu";

env.config();

export default function Modulos() {
    const { isLoading, error, data } = useQuery({
        queryKey: ['repoData'],
        queryFn: async () => {
            const response = await fetchApi(process.env.NEXT_PUBLIC_API_URL + 'modulos')

            if (response.isError) {
                throw response;
            } else {
                return response;
            }
        },
    });

    if (isLoading) return <span>Carregando...</span>;

    if (error) return <span>Ocorreu um erro: {error.message}</span>;

    console.log("Resposta da API:", data); // Depuração do retorno

    // Verifique se data é um array ou ajuste conforme necessário
    const lista = Array.isArray(data?.data) ? data.data : [];

    return (
        <div className="flex flex-col gap-4 p-4">
            <Header 
            texto={{
                nome1: "Módulos", 
                nome2: "Usuários" }} 
            link={{
                n1:"/modulos",
                n2:"/usuarios"}}
            mainPage="nome1"  
            />
            {/* InputBusca */}
            <InputBusca />

               {/* InputFiltro */}
                 <InputFiltro />

            {/* Renderizando dados */}
            <div>
                {lista.length > 0 ? (
                    lista.map((item, index) => (
                        <div key={index} className="p-2 border-b border-gray-300">
                            {item.nome || "Sem nome disponível"}
                        </div>
                    ))
                ) : (
                    <span>Nenhum dado encontrado</span>
                )}
            </div>
        </div>
    );
}
