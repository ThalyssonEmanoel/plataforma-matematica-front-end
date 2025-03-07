"use client";
import { useState, useEffect } from "react";
import { getCookie } from "@/actions/handleCookie";

/**
 * @VerificarPermissao Tive que mexer neste componente, pois não consigui usar o ApllicationContext
 */

const VerificarPermissao = ({ rota, verbo, children }) => {
  const [permissoes, setPermissoes] = useState([]);

  useEffect(() => {
    async function fetchPermissoes() {
      const permissoesCookie = await getCookie("PermissoesUser"); 
      if (permissoesCookie) {
        setPermissoes(JSON.parse(permissoesCookie));
      }
    }
    fetchPermissoes();
  }, []);

  // Praticamente a mesma coisa que o código passado
  const permissao = permissoes.find((p) => p.rota === rota);

  if (permissao && permissao[verbo]) {
    return <>{children}</>;
  }

  return null;
};

export default VerificarPermissao;
