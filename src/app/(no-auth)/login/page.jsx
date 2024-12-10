'use client'
import { useQuery } from "@tanstack/react-query"
import { fetchApi } from "@/utils/fetchApi"
import Image from "next/image"
import Submit from "@/components/Submit"
import env from "dotenv"
import './../../../global.css';

env.config();

export default function Login() {
  const { isLoading, error, data } = useQuery({
    queryKey: ['repoData'],
    queryFn: async () => {
      const response = await fetchApi(`${process.env.NEXT_PUBLIC_API_URL}/sua-rota`);

      if (response.isError) {
        throw response;
      } else {
        return response;
      }
    },
  });

  if (isLoading) return <span>Carregando...</span>;

  if (error) return <span>Ocorreu um erro: {error.message}</span>;

  return (
    <main className="flex w-full h-screen">
      {/* Lado esquerdo com a imagem */}
      <div className="w-1/2 h-full flex items-center justify-center bg-preto">
        <Image
          src="/m4.png"
          alt="Imagem da marca"
          width={450}
          height={450}
          className="object-contain"
        />
      </div>

      <div className="w-1/2 h-full flex items-center justify-center bg-white">
        <div className="w-full max-w-sm px-8 py-6 bg-white ">
          <h2 className="text-2xl text-center mb-10 text-preto">
            Login
          </h2>
            <p className="text-red-600 text-sm">Matrícula ou senha incorretas!</p>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                E-mail
              </label>
              <input
                type="email"
                placeholder="Digite seu e-mail"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Senha
              </label>
              <input
                type="password"
                placeholder="Digite sua senha"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="w-full flex items-center justify-between pt-2 pb-4">
              <div>
                <p>Lembrar Login</p>
              </div>
              <button type="button" className="text-blue-600">Esqueceu sua senha?</button>
            </div>
            <div className="w-full flex items-center justify-center">
            <Submit
              texto="Entrar"
              largura="15rem"
              >
            </Submit>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
