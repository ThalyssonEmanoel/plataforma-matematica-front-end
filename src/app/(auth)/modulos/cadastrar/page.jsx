'use client'
import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";
import env from "dotenv";
import Header from "@/components/nav-menu";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import Button from "@/components/button";

env.config();

export default function ModulosCadastrar() {
    const { isLoading, error, data } = useQuery({
        queryKey: ['repoData'],
        queryFn: async () => {
            const response = await fetchApi(process.env.NEXT_PUBLIC_API_URL + 'modulos/cadastrar')

            if (response.isError) {
                throw response;
            } else {
                return response;
            }
        },
    });

    if (isLoading) {
        return (
          <main className="flex items-center justify-center h-screen">
              <div className="border-t-4 border-verde border-solid w-16 h-16 rounded-full animate-spin"></div>
          </main>
        )
    }

    if (error) {
        return <span>Ocorreu um erro: {error.message}</span>;
    }
    return (
      <main className="flex flex-col gap-4">
        <Header 
        texto={{
          nome1: "Módulos", 
          nome2: "Usuários",
          nome3:"Criando Módulo" }} 
        link={{
          n1:"/modulos",
          n2:"/usuarios",
          n3:"/modulos/cadastrar"}}
        mainPage="nome3"  
        />
      <div> 
        <h1 className="font-varela text-2xl">Criar módulo</h1>
            <Input type="text" placeholder="Insira o título do módulo"/>
            <Input type="text" placeholder="Insira a descrição do módulo" /> {/*Preciso adicionar uma altura para esse input*/}
            <Button 
            className=""
            texto="Criar" 
            largura="130px" 
            onClick={() => console.log('Botão clicado!')} 
            />
      </div>
      </main>
    );
}
