"use client";

import Button from "@/components/button";
import CardModulo from "@/components/CardModulo";
import { useState } from "react";
import ModalBase from "./modalBase";
import FormAtzModulo from "./FormAtzModulo";
import FormModalAula from "./FormModalAula";
import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";

export default function ModuloCard({ modulo_id }) {

  const [isModalAula, setIsModalAula] = useState(false);
  const [isModalModulo, setIsModalModulo] = useState(false);

  const { isLoading, error, data } = useQuery({
    queryKey: ["getModulosid"],
    queryFn: async () => {
      const response = await fetchApi(
              process.env.NEXT_PUBLIC_API_URL + "modulo/" + modulo_id,
              "GET",
              {},
              "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkYXRhIjp7Il9pZCI6Mn0sImlhdCI6MTczNDQ4NjI2MSwiZXhwIjoxNzQ3NDQ2MjYxfQ.R71ByTnt_3UbuPCnmHTM1Esxmd5cLDQk7cS9Zle8RQY"
            );
      console.log("chamou")
      return response.data;
    },
    enabled: !!modulo_id,
  });

  const handleOpenModalAula = () => {
    setIsModalAula(true);
  };

  const handleOpenModalModulo = () => {
    setIsModalModulo(true);
  };

  const handleCloseModal = () => {
    setIsModalAula(false);
    setIsModalModulo(false);
  };

  if (!data) return null;

  return (
    <div>
      <div className="border-t-2 p-3">
        <div className="w-full flex items-center justify-end ">
          <Button texto="Atualizar Modulo" largura="8rem" key={data.id} onClick={handleOpenModalModulo}></Button>
        </div>
        <div className="w-full pb-4">
          <h2 className="text-center text-2xl">Modulo de {data.titulo}</h2>
        </div>
        <div className="w-full flex items-center justify-center">
          <CardModulo
            key={data.id}
            titulo={data.titulo}
            descricao={data.descricao}
            image={data.image}
            id={data.id}
          />
        </div>
      </div>
      <div className="border-t-2 p-3 mt-6">
        <div className="w-full flex items-center justify-end">
          <Button className="w-1/12" texto="Criar Aula" largura="6rem" key={`${data.id}-criar-aula`} onClick={handleOpenModalAula} />
        </div>
        <div className="w-full pb-4">
          <h2 className="text-center text-2xl">Aulas do Modulo</h2>
        </div>
      </div>

      {isModalAula &&
        <div className="p-8">
            <FormModalAula
              modulo_id={data.id}
              fecharModal={handleCloseModal}
              isOpen={isModalAula}>
            </FormModalAula>
        </div>
      }

      {isModalModulo &&
        <div className="p-8">
          <ModalBase
            isOpen={isModalModulo}
            onClose={handleCloseModal}
            title="Atualizar módulo"
            onButtonClick={handleCloseModal}
          >
            <FormAtzModulo modulo={data} fecharModal={handleCloseModal}></FormAtzModulo>
          </ModalBase>
        </div>
      }

    </div>
  );
}
