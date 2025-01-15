"use client";

import Button from "@/components/button";
import CardModulo from "@/components/CardModulo";
import { useState } from "react";
import ModalBase from "./modalBase";
import FormAtzModulo from "./FormAtzModulo";
import FormModalAula from "./FormModalAula";

export default function ModuloCard({ modulo, aula }) {

  const [isModalAula, setIsModalAula] = useState(false);
  const [isModalModulo, setIsModalModulo] = useState(false);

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

  if (!modulo) return null;

  return (
    <div>
      <div className="border-t-2 p-3">
        <div className="w-full flex items-center justify-end ">
          <Button texto="Atualizar Modulo" largura="8rem" key={modulo.id} onClick={handleOpenModalModulo}></Button>
        </div>
        <div className="w-full pb-4">
          <h2 className="text-center text-2xl">Modulo de {modulo.titulo}</h2>
        </div>
        <div className="w-full flex items-center justify-center">
          <CardModulo
            key={modulo.id}
            titulo={modulo.titulo}
            descricao={modulo.descricao}
            image={modulo.image}
            id={modulo.id}
          />
        </div>
      </div>
      <div className="border-t-2 p-3 mt-6">
        <div className="w-full flex items-center justify-end">
          <Button className="w-1/12" texto="Criar Aula" largura="6rem" key={`${modulo.id}-criar-aula`} onClick={handleOpenModalAula}/>
        </div>
        <div className="w-full pb-4">
          <h2 className="text-center text-2xl">Aulas do Modulo</h2>
        </div>
      </div>

      {isModalAula &&
        <div className="p-8">
          <ModalBase
            isOpen={isModalAula}
            onClose={handleCloseModal}
            title="Criar aula"
            onButtonClick={handleCloseModal}
          >
            <FormModalAula aula={aula} modulo_id={modulo.id} fecharModal={handleCloseModal}></FormModalAula>
          </ModalBase>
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
            <FormAtzModulo modulo={modulo} fecharModal={handleCloseModal}></FormAtzModulo>
          </ModalBase>
        </div>
      }

    </div>
  );
}
