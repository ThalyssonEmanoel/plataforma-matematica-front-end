'use client';
import { useRouter } from "next/navigation";

const CardModulo = ({ titulo, descricao, image, id = null, dataTest = null }) => {
    const router = useRouter();

    return (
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
                        src={image}
                        alt="Imagem do módulo"
                        className="w-full h-full object-cover"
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
    );
};

export default CardModulo;
