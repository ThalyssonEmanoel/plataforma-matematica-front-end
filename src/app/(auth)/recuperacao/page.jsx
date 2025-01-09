'use client'

import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";

export default function Recuperacao() {
    const { isLoading, error, data } = useQuery({
        queryKey: ['repoData'],
        queryFn: async () => {
            const response = await fetchApi(
                process.env.NEXT_PUBLIC_API_URL + 'arquivos', // URL
                "DELETE", // Método
                null, // Corpo (opcional, no caso de DELETE geralmente não há corpo)
                process.env.NEXT_PUBLIC_PROFESSOR_TOKEN // Token
            );
            
            console.log(response)
			return response;
			
        },
    })

    if (isLoading) return <span>Carregando...</span>
    console.log(error && error)
    console.log(data && data)

    if (error) return <span>Ocorreu um erro: {error.message}</span>

    return (
        <div className="flex flex-col gap-4">
            carregou
        </div>
    )
}