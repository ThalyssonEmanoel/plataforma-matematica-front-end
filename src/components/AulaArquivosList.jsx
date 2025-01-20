'use client'

import Image from "next/image";

function baixarArquivo(url) {
  window.open(`/api/arquivo?path=${encodeURIComponent(url)}`, '_blank');
};

const AulaArquivosList = ({ dataArquivos, tipoArquivo}) => {
  return (
    <>

      {dataArquivos && dataArquivos.data?.map((arquivo, index) => {
        if (arquivo.tipo == tipoArquivo) {
          return (
            <div key={arquivo.url} className="flex items-center p-3">
              <Image
                src="/pdf-image.png"
                alt="imagem se um pdf."
                width={24}
                height={24}
              />
              <button type="button" onClick={() => baixarArquivo(arquivo.url)} className="pl-2 text-sm" data-test={"aula-"+ tipoArquivo +"-" + index}>
                {arquivo.url.split('/').pop()}
              </button>
            </div>
          );
        }
        return null
      })}

    </>
  );
};


export default AulaArquivosList;
