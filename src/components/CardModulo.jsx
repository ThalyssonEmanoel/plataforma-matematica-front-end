'use client';
import { useState } from 'react';
import { useRouter } from "next/navigation";
import VerificarPermissao from './VerificarPermissao';

const CardModulo = ({ titulo, descricao, image, id = null, dataTest = null }) => {
    const [imgSrc, setImgSrc] = useState(image);
    const router = useRouter();

    const handleImageError = () => {
        setImgSrc('/image1.png'); // Imagem de fallback caso haja erro no carregamento
    };

    const handRedirectGerenciamento = () => {
        router.push(`/modulos/gerenciar?moduloId=${id}`);
    };    

    return (
        <div className="w-[400px] h-[300px]" disabled={!id}>
            <div className="bg-white shadow-md rounded-lg overflow-hidden w-full flex flex-col text-start h-full relative">
                <div className="h-52 bg-gray-200 flex-shrink-0 relative">
                    <img
                        src={imgSrc}
                        alt="Imagem do módulo"
                        className="w-full h-full object-cover"
                        onError={handleImageError}
                    />
                    <VerificarPermissao rota="modulo" verbo="post">
                        <button className="absolute top-2 right-2 bg-verde p-2 rounded-md shadow-md z-10"
                                onClick={handRedirectGerenciamento}>
                            <img src="/lapis.png" alt="Editar" className="w-6 h-6"  />
                        </button>
                    </VerificarPermissao>
                </div>

                <button className="p-3 bg-[#383838] flex flex-col flex-grow"
                                            data-test={dataTest}
                                            onClick={() => { router.push(`/aula?modulo_id=${id}`) }}
                                            disabled={!id}>
                    <h3 className="font-bold text-lg text-white text-start line-clamp-1">
                        {titulo || ""}
                    </h3>
                    <p className="text-white text-sm mt-1 line-clamp-3 overflow-hidden text-ellipsis h-[50px]">
                        {descricao || ""}
                    </p>
                </button>
            </div>
        </div>
    );
};

export default CardModulo;
