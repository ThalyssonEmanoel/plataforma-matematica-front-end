'use client'
import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";
import env from "dotenv";
import Header from "@/components/nav-menu";

env.config();


export default function ModulosCadastrar() {
    const { isLoading, error, data } = useQuery({
        queryKey: ['repoData'],
        queryFn: async () => {
            const response = await fetchApi(process.env.NEXT_PUBLIC_API_URL + '/modulos/cadastrar')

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
			<Header texto="Cadastrar" link="/modulos/cadastrar" />
		</div>
	)
}