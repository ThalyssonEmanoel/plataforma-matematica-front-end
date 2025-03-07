import { redirect } from "next/navigation";
import { auth } from "../../../auth";
import { ApplicationProvider } from "@/context/ApplicationContext";
import { getCookie } from "@/actions/handleCookie";

export default async function AuthLayout({ children }) {
  const session = await auth();

  const token = await getCookie("access_token");
  const permissoes = await getCookie("PermissoesUser");
  const nome = await getCookie("nome");
  const matricula = await getCookie("matricula");

  if (!session) {
    redirect("/login");
  }
  return (
    <ApplicationProvider token={token} permissoes={permissoes} nome={nome} matricula={matricula}>
      <>{children}</>
    </ApplicationProvider>
  );
}