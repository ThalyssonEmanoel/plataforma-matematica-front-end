import { createCookie } from "@/actions/handleCookie.js";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { fetchApiLogin } from "./src/utils/fetchApiLogin"; // Import fetchApi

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
          let data = await fetchApiLogin(route + "login", "POST", {
            matricula: credentials.matricula,
            senha: credentials.senha,
          });

          console.log("Resposta da API:", data);

          if (!data.error && data.data && data.data.usuario) {
            const { access_token, refresh_token, usuario, permissoes } = data.data;
            await createCookie("access_token", access_token);
            await createCookie("refresh_token", refresh_token);
            await createCookie("PermissoesUser", JSON.stringify(permissoes));
            await createCookie("nome", usuario.nome); 
            console.log("Nome do usuário:", usuario.nome);
            await createCookie("matricula", usuario.matricula); 

            return {
              id: usuario.id.toString(),
              nome: usuario.nome,
              matricula: usuario.matricula,
              grupo_id: usuario.grupo_id,
              active: usuario.active,
              access_token,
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
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.nome = user.nome;
        token.matricula = user.matricula;
        token.grupo_id = user.grupo_id;
        token.active = user.active;
        token.access_token = user.access_token;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = token.id;
      session.user.nome = token.nome;
      session.user.matricula = token.matricula;
      session.user.grupo_id = token.grupo_id;
      session.user.active = token.active;
      session.access_token = token.access_token;
      return session;
    },
  },
});