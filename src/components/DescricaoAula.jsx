'use client'

import AulaArquivosList from "./AulaArquivosList";
import FinalizarAula from "./FinalizarAula";

const DescricaoAula = ({ dadosAulas, data, dataArquivos, modal, indexAula }) => {
  return (
    <>
      <div className={modal ? "p-3" : "w-full flex items-center justify-center"}>
        <div className={modal ? "" : "w-9/12"}>
          <div className="flex items-center justify-between p-3" data-test="aula-cabecalho" >
            <h1 className="w-full text-center text-2xl" data-test="aula-titulo">{dadosAulas && dadosAulas[indexAula].titulo}</h1>
            {dadosAulas && dadosAulas[indexAula] && (
            <FinalizarAula aula_id={dadosAulas[indexAula].id} feitas={data.data.feitas} ></FinalizarAula>
            )}
          </div>

          <p className="text-justify p-3" data-test="aula-descricao">{dadosAulas && dadosAulas[indexAula].descricao}</p>

          <div>
            <h2 className="pl-3 text-xl">Conteúdo em arquivo</h2>

            <AulaArquivosList
              dataArquivos={dataArquivos}
              tipoArquivo="conteudo">
            </AulaArquivosList>

            <h3 className="pt-3 pl-3">Gabarito</h3>

            <AulaArquivosList
              dataArquivos={dataArquivos}
              tipoArquivo="gabarito">
            </AulaArquivosList>
          </div>
        </div>
      </div>
    </>
  );
};


export default DescricaoAula;
