'use client'

import FinalizarAula from "./finalizarAula";
import Image from "next/image";

function baixarArquivo(url) {
  window.open(`/api/arquivo?path=${encodeURIComponent(url)}`, '_blank');
};

const DescricaoAula = ({ dadosAulas, data, dataArquivos, modal, indexAula }) => {
  return (
    <>
      <div className={modal ? "p-3" : "w-full flex items-center justify-center"}>
        <div className={modal ? "" : "w-9/12"}>
          <div className="flex items-center justify-between p-3" data-test="aula-cabecalho" >
            <h1 className="w-full text-center text-2xl" data-test="aula-titulo">{dadosAulas && dadosAulas[indexAula].titulo}</h1>
            <FinalizarAula aula_id={dadosAulas[indexAula].id} feitas={data.data.feitas} ></FinalizarAula>
          </div>

          <p className="text-justify p-3" data-test="aula-descricao">{dadosAulas && dadosAulas[indexAula].descricao}</p>

          <div>
            <h2 className="pl-3 text-xl">Conteúdo em arquivo</h2>
            {dataArquivos && dataArquivos.data?.map((arquivo, index) => {
              if (arquivo.tipo == "conteudo") {
                return (
                  <div key={arquivo.url} className="flex items-center p-3">
                    <Image
                      src="/pdf-image.png"
                      alt="imagem se um pdf."
                      width={24}
                      height={24}
                    />
                    <button type="button" onClick={() => baixarArquivo(arquivo.url)} className="pl-2 text-sm" data-test={"aula-conteudo-" + index}>
                      {arquivo.url.split('/').pop()}
                    </button>
                  </div>
                );
              }
              return null
            })}
            <h3 className="pt-3 pl-3">Gabarito</h3>
            {dataArquivos && dataArquivos.data?.map((arquivo, index) => {
              if (arquivo.tipo == "gabarito") {
                return (
                  <div key={arquivo.url} className="flex items-center p-3">
                    <Image
                      src="/pdf-image.png"
                      alt="imagem se um pdf."
                      width={24}
                      height={24}
                    />
                    <button type="button" onClick={() => baixarArquivo(arquivo.url)} className="pl-2 text-sm" data-test={"aula-gabarito-" + index}>
                      {arquivo.url.split('/').pop()}
                    </button>
                  </div>
                );
              }
              return null
            })}
          </div>
        </div>
      </div>
    </>
  );
};


export default DescricaoAula;
