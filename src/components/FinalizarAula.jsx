'use client'

import { useMutation } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi"; // Certifique-se de importar a função de requisição
import Button from '@/components/button';
import { useQueryClient } from "@tanstack/react-query";

export default function FinalizarAula({ aula_id, feitas }) {

    const listaDefeitos = feitas.map(item => item.aula.id);

    const queryClient = useQueryClient()
    
    const { mutate, isLoading, error, data } = useMutation({
        mutationFn: async () => {
          const response = await fetchApi(
            process.env.NEXT_PUBLIC_API_URL + 'aula/status',
            "POST",
            {
                "aluno_id": 3,
                "aula_id": aula_id,
                "feito": true
            },
            "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkYXRhIjp7Il9pZCI6Mn0sImlhdCI6MTczNDQ4NjI2MSwiZXhwIjoxNzQ3NDQ2MjYxfQ.R71ByTnt_3UbuPCnmHTM1Esxmd5cLDQk7cS9Zle8RQY"
          );

          queryClient.invalidateQueries(["aulasConteudoGet"])
          if(response.error){
            return alert("Erro ao finalizar a aula.")
          }
          return response;
        }
    });

    const handleClick = () => {
        !listaDefeitos.includes(aula_id) ? mutate() : console.log("aula já finalzada")
    };

    return (
        <>
        <Button className="w-1/12" texto="Marcar como feito" largura="10rem" onClick={handleClick}></Button>
        </>
    );
}

