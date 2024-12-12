'use client'

import { useState } from "react"
import { useMutation } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi"
import { useRouter } from "next/navigation";
import Image from "next/image"
import Submit from "@/components/Submit"
import env from "dotenv"
import './../../../global.css';
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

env.config();

export default function Login() {

  const router = useRouter();

  const [matricula, setMatricula] = useState('')
  const [senha, setSenha] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isError, setIsError] = useState(false)

  const mutation = useMutation({
    mutationFn: async ({ matricula, senha }) => {
      const response = await fetchApi(
        `${process.env.NEXT_PUBLIC_API_URL}login`,
        "POST",
        { matricula, senha }
      );
      return response.data;
    },
    onSuccess: (data) => {
      if(data.error){
        setIsError(true)
        setMatricula("")
        setSenha("")
      }else{
        console.log("logou")
        // router.push('/modulos')
      }
    },
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsLoading(true)
    mutation.mutate({ matricula, senha });
    setIsLoading(false)
  };

  if (isLoading) return <span>Carregando...</span>;

  return (
    <main className="flex w-full h-screen">
      <div className="w-1/2 h-full flex items-center justify-center bg-preto">
        <Image
          src="/m4.png"
          alt="Imagem da marca"
          width={450}
          height={450}
          className="object-contain"
          data-test="imagem-m4"
        />
      </div>

      <div className="w-1/2 h-full flex items-center justify-center bg-white">
        <div className="w-full max-w-sm px-8 py-6 bg-white ">
          <h2 className="text-2xl text-center mb-10 text-preto" data-test="form-login">
            Login
          </h2>
          {isError && <p className="text-red-600 text-sm" data-test="credenciais-error">Matrícula ou senha incorretas!</p>}
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <Label htmlFor="matricula" data-test="label-matricula">
                Matrícula
              </Label>
              <Input 
                id="matricula" 
                type="text" 
                placeholder="Digite seu matrícula"
                data-test="input-matricula"
                value={matricula}
                onChange={(e) => setMatricula(e.target.value)}>
              </Input>
            </div>
            <div>
              <Label htmlFor="senha" data-test="label-senha">
                Senha
              </Label>
              <Input 
                  id="senha" 
                  type="password" 
                  placeholder="Digite sua senha"
                  data-test="input-senha"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}>
                    
              </Input>
            </div>
            <div className="w-full flex items-center justify-between pt-2 pb-4">
              <div className="w-1/2 flex items-center justify-start">
                <Checkbox data-test="checkbox"></Checkbox>
                <p className="pl-2">Lembrar Login</p>
              </div>
              <button type="button" className="text-blue-600" data-test="button-esqueceu">Esqueceu sua senha?</button>
            </div>
            <div className="w-full flex items-center justify-center">
              <Submit
                texto="Entrar"
                largura="15rem"
                data-test="form-submit"
              >
              </Submit>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
