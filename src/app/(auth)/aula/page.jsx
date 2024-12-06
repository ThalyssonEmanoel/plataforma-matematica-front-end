'use client'

import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";
import env from "dotenv"
import Button from "@/components/button";
import Submit from "@/components/Submit";

env.config();

export default function Aula() {
    const { isLoading, error, data } = useQuery({
        queryKey: ['repoData'],
        queryFn: async () => {
            const response = await fetchApi(process.env.NEXT_PUBLIC_API_URL + 'aula')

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
            {console.log(data && data)}
            <Button texto="Enviar" largura="10rem"> </Button>
            <Submit texto="Enviar" largura="10rem"> </Submit>
        </div>
    )
}