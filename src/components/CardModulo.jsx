'use client';
import { useRouter } from "next/navigation";
import VerificarPermissao from './VerificarPermissao';
import { useEffect, useState } from "react";

const CardModulo = ({ titulo, descricao, image, id = null, dataTest = null, buttonActive = true }) => {
  const router = useRouter();
  const [imgSrc, setImgSrc] = useState('/image1.png');

  useEffect(() => {
    if (image) {
      setImgSrc(image);
    }
  }, [image]);

  const handleImageError = () => {
    setImgSrc('/image1.png'); // Imagem de fallback caso haja erro no carregamento
  };

  const handRedirectGerenciamento = () => {
    router.push(`/modulos/gerenciar?moduloId=${id}`);
  };

  <VerificarPermissao rota="modulo" verbo="post">
    <button className="absolute top-2 right-2 bg-verde p-2 rounded-md shadow-md z-10"
      onClick={handRedirectGerenciamento}>
      <img src="/lapis.png" alt="Editar" className="w-6 h-6" />
    </button>
  </VerificarPermissao>

  return (
    <>
      <div className='relative'>

        <VerificarPermissao rota="modulo" verbo="post">
          {buttonActive && (
            <button className="absolute top-2 right-2 bg-verde p-2 rounded-md shadow-md z-10"
              onClick={handRedirectGerenciamento}>
              <img src="/lapis.png" alt="Editar" className="w-6 h-6" />
            </button>
          )}

        </VerificarPermissao>

        <button
          data-test={dataTest}
          onClick={() => { router.push(`/aula?modulo_id=${id}`) }}
          className="w-[400px] h-[300px]"
          disabled={!id}
        >
          <div className="bg-white shadow-md rounded-lg overflow-hidden w-full flex flex-col text-start h-full">
            {/* Imagem */}
            <div className="h-52 bg-gray-200 flex-shrink-0">
              <img
                src={imgSrc}
                alt="Imagem do módulo"
                className="w-full h-full object-cover"
                onError={handleImageError}
              />
            </div>

            {/* Conteúdo */}
            <div className="p-3 bg-[#383838] flex flex-col flex-grow">
              <h3 className="font-bold text-lg text-white text-start line-clamp-1">
                {titulo || ""}
              </h3>
              <p className="text-white text-sm mt-1 line-clamp-3 overflow-hidden text-ellipsis h-[50px]">
                {descricao || ""}
              </p>
            </div>
          </div>
        </button>
      </div>
    </>
  );

};

export default CardModulo;
