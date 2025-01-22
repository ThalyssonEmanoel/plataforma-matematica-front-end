'use client'

import { useState } from "react"
import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi"
import { useRouter } from "next/navigation";
import Image from "next/image"
import Submit from "@/components/Submit"
import env from "dotenv"
import './../../../global.css';
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { login } from "../../../schemas/loginSchema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

env.config();

export default function Login() {

  const router = useRouter();
  const [dadosLogin, setDadosLogin] = useState(false)
  const [errorLogin, setErrorLogin] = useState(false)

  const { isLoading, error, data } = useQuery({
    queryKey: ["loginPost",dadosLogin],
    queryFn: async () => {
      const response = await fetchApi(
        process.env.NEXT_PUBLIC_API_URL + "login",
        "POST",
        dadosLogin,
        null
      );
      if (response.error) {
        setErrorLogin(response.error)
        throw response;
      } else {
        router.push('/modulos')
        return response;
      }
    },
    enabled: !!dadosLogin,
  });

  const onSubmit = (dataForm) => {
    setDadosLogin(dataForm)
  };

  const form = useForm({
    resolver: zodResolver(login),
    defaultValues: {
      matricula: "",
      senha: "",
    },
  });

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
          {errorLogin && <p className="text-red-600 text-sm" data-test="credenciais-error">Matrícula ou senha incorretas!</p>}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

              <FormField
                control={form.control}
                name="matricula"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base">Matrícula</FormLabel>
                    <FormControl>
                      <Input
                        id="matricula"
                        data-test="inputMatricula"
                        type="text"
                        placeholder="Digite sua matrícula..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage data-test="errorMatricula" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="senha"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm">Senha</FormLabel>
                    <FormControl>
                      <Input
                         id="senha"
                         type="password"
                         placeholder="Digite sua senha..."
                         data-test="inputSenha"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage data-test="errorSenha" />
                  </FormItem>
                )}
              />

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
          </Form>
        </div>
      </div>
    </main>
  );
}
