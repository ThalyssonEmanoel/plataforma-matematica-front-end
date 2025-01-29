'use client'
import { useRouter } from "next/navigation";
  
const CardModulo = ({ titulo, descricao, image, id=null, dataTest=null }) => {
    const router = useRouter();

    return (
        <button data-test={dataTest} onClick={() => {router.push(`/aula?modulo_id=${id}`)}}>

        <div className="bg-white shadow-md rounded-lg overflow-hidden max-w-sm">
            {/* Imagem */}
            <div className="h-40 bg-gray-200">
                <img
                    src={image}
                    alt="Imagem do módulo"
                    className="w-full h-full object-cover"
                    />
            </div>

            {/* Conteúdo */}
            <div className="p-4 bg-[#383838]">
                <h3 className="font-bold text-lg mb-2 text-white">
                    {titulo || ""}
                </h3>
                <p className="text-white text-sm">
                    {descricao || ""}
                </p>
            </div>
        </div>
    </button>
    );
};

export default CardModulo;
