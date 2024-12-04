'use client'

import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";
import env from "dotenv"

env.config();

export default function Example() {
    const { isLoading, error, data } = useQuery({
        queryKey: ['repoData'],
        queryFn: async () => {
            const response = await fetchApi(process.env.NEXT_PUBLIC_API_URL + 'usuario')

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
            <h1 className="text-2xl">Usuários</h1>
            <span>Página de usuários</span>
            <div>
                <table>
                    <thead>
                        <tr>
                            <th>Usuários</th>
                            <th>Matrícula</th>
                            <th>Ativo</th>
                        </tr>
                    </thead>
                    <tbody>
                        {console.log(data)}
                        {data && data.data.data?.map((usuario) => (
                            <tr key={usuario.id}>
                                <td>{usuario.nome}</td>
                                <td>{usuario.matricula}</td>
                                <td>{usuario.active ? 'true' : 'false'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
