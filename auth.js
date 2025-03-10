import { createCookie } from "@/actions/handleCookie.js";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { fetchApiLogin } from "./src/utils/fetchApiLogin";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        matricula: {},
        senha: {},
      },
      authorize: async (credentials) => {
        console.log("Credenciais do front:", credentials);
        let route = process.env.NEXT_PUBLIC_API_URL;
        let data = await fetchApiLogin(route + "login", "POST", {
          matricula: credentials.matricula,
          senha: credentials.senha,
        });
        console.log("Resposta da API:", data);

        if (!data.error && data.data && data.data.usuario) {
          const { access_token, usuario, permissoes } = data.data;
          await createCookie("access_token", access_token);
          await createCookie("nome", usuario.nome);
          await createCookie("matricula", usuario.matricula);
          return {
            id: usuario.id.toString(),
            nome: usuario.nome,
            matricula: usuario.matricula,
            grupo_id: usuario.grupo_id,
            active: usuario.active,
            access_token,
            permissoes
          };
        }
        return null;
      },
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      session.user = token.user;
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.user = user;
      }
      return token;
    },
  },
  trustHost: true,
});
