"use client";

import Button from "@/components/button";
import CardModulo from "@/components/CardModulo";
import { useEffect, useState } from "react";
import ModalBase from "./modalBase";
import FormAtzModulo from "./FormAtzModulo";
import FormModalAula from "./FormModalAula";
import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";

export default function ModuloCard({ modulo_id }) {
  const [isModalAula, setIsModalAula] = useState(false);
  const [isModalModulo, setIsModalModulo] = useState(false);

  const { isLoading, error, data } = useQuery({
    queryKey: ["getModulosid", modulo_id],
    queryFn: async () => {
      const response = await fetchApi(
        process.env.NEXT_PUBLIC_API_URL + "modulo/" + modulo_id,
        "GET",
        {}
      );
      console.log("response");
      console.log(response);
      return response.data;
    },
    enabled: !!modulo_id,
  });

  const [imgSrc, setImgSrc] = useState('/image1.png');

  // Quando os dados são carregados ou atualizados, define a imagem
  useEffect(() => {
    if (data && data.image) {
      setImgSrc(data.image);
    }
  }, [data]);

  const handleImageError = () => {
    setImgSrc('/image1.png');
  };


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
        <div className="w-full flex items-center justify-end text-white">
          <Button
            texto="Editar Módulo"
            largura="8rem"
            key={data.id}
            dataTest="buttonAtzModulo"
            onClick={handleOpenModalModulo}
          ></Button>
        </div>
        <div className="w-full pb-4">
          <h2 className="text-center text-2xl" data-test="titulo-modulo">
            Módulo de {data.titulo}
          </h2>
        </div>
        <div className="w-full flex items-center justify-center">
          {/* CardModulo com texto centralizado */}
          <div className="bg-preto rounded-lg shadow-md overflow-hidden transition-transform transform hover:scale-105 w-full max-w-md">
            {/* Imagem do módulo */}
            <img
              src={imgSrc}
              alt={data.titulo}
              className="w-full h-48 object-cover"
              onError={handleImageError}
            />

            {/* Conteúdo do card */}
            <div className="p-4 flex flex-col  text-start">
              {/* Título do módulo */}
              <h2 className="text-xl font-semibold mb-2 text-white">{data.titulo}</h2>

              {/* Descrição do módulo */}
              <p className="text-white">{data.descricao}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t-2 p-3 mt-6">
        <div className="w-full flex items-center justify-end">
          <Button
            className="w-1/12"
            texto="Criar Aula"
            largura="6rem"
            key={`${data.id}-criar-aula`}
            dataTest="buttonCriarAula"
            onClick={handleOpenModalAula}
          />
        </div>
        <div className="w-full pb-4">
          <h2 className="text-center text-2xl">Aulas do Módulo</h2>
        </div>
      </div>

      {isModalAula && (
        <div className="p-8">
          <FormModalAula
            modulo_id={data.id}
            fecharModal={handleCloseModal}
            isOpen={isModalAula}
          ></FormModalAula>
        </div>
      )}

      {isModalModulo && (
        <div className="p-8">
          <ModalBase
            isOpen={isModalModulo}
            onClose={handleCloseModal}
            title="Atualizar módulo"
            onButtonClick={handleCloseModal}
          >
            <FormAtzModulo
              modulo={data}
              fecharModal={handleCloseModal}
            ></FormAtzModulo>
          </ModalBase>
        </div>
      )}
    </div>
  );
}
