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

          if (!data.error && data.data && data.data.usuario) {
            // console.log("Usuario:", data.data);
            const { access_token, refresh_token, usuario, permissoes } = data.data;
            // console.log("PermissoesUser:", JSON.stringify(permissoes));
            await createCookie("access_token", access_token);
            await createCookie("refresh_token", refresh_token);
            await createCookie("PermissoesUser", JSON.stringify(permissoes));

            // Retorna o objeto de usuário no formato esperado pelo NextAuth.js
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
      // Adiciona os dados do usuário ao token JWT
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
      // Adiciona os dados do token à sessão do usuário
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