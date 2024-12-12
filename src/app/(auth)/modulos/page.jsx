'use client'

import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";
import env from "dotenv"
import Header from "@/components/nav-menu";

env.config();


export default function Modulos() {
    const { isLoading, error, data } = useQuery({
        queryKey: ['repoData'],
        queryFn: async () => {
            const response = await fetchApi(process.env.NEXT_PUBLIC_API_URL + 'sua rota')

            if (response.isError) {
				throw response;
			} else {
				return response;
			}
        },
    })

    if (isLoading) return <span>Carregando...</span>

    if (error) return <span>Ocorreu um erro: {error.message}</span>

    return (
        <div className="flex flex-col gap-4">
            <Header 
            texto={{
                nome1: "Módulos", 
                nome2: "Usuários" }} 
            link={{
                n1:"/modulos",
                n2:"/usuarios"}}
            mainPage="nome1"  
            />
            Hellor World!

            {/*Esse "botão" é apenas e unicamente para testar*/}
            <div  className="bg-slate-500 w-20 ml-10">
            <a href="/modulos/cadastrar">Cadastrar</a>
            </div>

        </div>
    )
}