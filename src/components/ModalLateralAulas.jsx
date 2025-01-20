import React from "react";
import Image from "next/image";

export default function ModalLateralAulas({ setModal, dadosAulas, setIndex, modal, indexAula, feitas }) {

  const listaDefeitos = feitas.map(item => item.aula.id);

  return (
    <div className={`bg-white border-l-2 border-gray-200 shadow-lg ${modal ? "min-h-screen w-1/4" : "block w-10"}`} data-test="modal">
      <div className={`flex items-center justify-between border-cinza_c2  ${modal ? "p-5 border-b-2" : "p-1"}`} data-test="modal-cabecalho">
        <p className={`text-xl ${modal ? "" : "hidden"}`} data-test="modal-titulo" >Conteúdo do Modulo</p>
        <button type="button" onClick={() => { setModal(false) }}>
          <Image
            className={`mr-5 ${modal ? "" : "hidden"}`}
            data-test="modal-fecharModal"
            src="/x.png"
            alt="Fechar Modal"
            width={18}
            height={18}
          />
        </button>
        <button
          type="button"
          className={`${modal ? "hidden" : "block"}`}
          onClick={() => { setModal(true) }}
        >
          <Image
            data-test="button-abrirModal"
            className="pt-2 pr-2 opacity-50 hover:opacity-90 duration-500"
            src="/seta-esquerda.png"
            alt="botão de abrir o modal."
            width={25}
            height={25}
          />
        </button>
      </div>
      <div className={`overflow-y-auto h-full ${modal ? "" : "hidden"}`}>
        {dadosAulas && dadosAulas?.map((aula, index) => (
          <div className={`flex items-center justify-start p-3 ${index == indexAula ? "bg-gray-200" : ""}`} data-test={"modal-aula-" + index} key={index}>
            {listaDefeitos.includes(aula.id) ?
              <Image
                src="/check.png"
                alt="imagem se um pdf."
                width={22}
                height={22}
                data-test={"finalizada-"+index}
              />
              :
              <Image
                src="/checkgray.png"
                alt="imagem se um pdf."
                width={22}
                height={22}
                data-test={"naoFinalizada-"+index}
              />
            }
            <button className={`ml-3 text-left`} onClick={() => { setIndex(index) }}>
              {aula.titulo}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
