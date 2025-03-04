import { createCookie } from "@/actions/handleCookie.js";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        matricula: { label: "Matricula", type: "text" },
        senha: { label: "Senha", type: "password" },
      },
      authorize: async (credentials) => {
        console.log("Credenciais do front:", credentials);

        try {
          let route = process.env.NEXT_PUBLIC_API_URL;
          let response = await fetch(route + "login", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              matricula: credentials.matricula,
              senha: credentials.senha,
            }),
          });

          let data = await response.json();

          console.log("Resposta da API:", data);

          if (!data.error && data.data && data.data.payload) {
            await createCookie("access_token", data.data.token, data.data.payload.exp);
            await createCookie("PermissoesUser", JSON.stringify(`[{"ver":"true"}]`), data.data.payload.exp);

            return {
              ...data.data.payload,
            };
          } else {
            console.error("Erro na autenticação:", data.error);
            return null;
          }
        } catch (error) {
          console.error("Erro ao processar a autenticação:", error);
          return null;
        }
      },
    }),
  ],
});