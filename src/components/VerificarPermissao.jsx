"use client";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";

/**
 * @VerificarPermissao Tive que mexer neste componente, pois não consigui usar o ApllicationContext
 */

const VerificarPermissao = ({ rota, verbo, children }) => {
  const { data: session, status } = useSession();
  const [permissoes, setPermissoes] = useState([]);
  
  console.log("Permissoes:", permissoes);
  
  useEffect(() => {
    if (status === "authenticated" && session.user.permissoes) {
      setPermissoes(session.user.permissoes);
    }
  }, [status, session]);

  if (status === "loading") {
    return <p>Loading...</p>;
  }

  if (status !== "authenticated") {
    return <p>Not authenticated</p>;
  }

  const permissao = permissoes.find((p) => p.rota === rota);

  if (permissao && permissao[verbo]) {
    return <>{children}</>;
  }

  return null;
};

export default VerificarPermissao;
