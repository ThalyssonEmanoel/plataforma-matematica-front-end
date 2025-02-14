'use client'
import { useRouter } from "next/navigation";
  
const CardModulo = ({ titulo, descricao, image, id=null, dataTest=null }) => {
    const router = useRouter();

    return (
        <button 
            data-test={dataTest} 
            onClick={() => { if (id) router.push(`/aula?modulo_id=${id}`); }} 
            disabled={!id}
        >
            <div className="bg-white shadow-md rounded-lg overflow-hidden" style={{ minWidth: '400px', maxWidth: '400px', minHeight: '410px', maxHeight: '410px' }}>
                {/* Imagem */}
                <div className="h-60 bg-gray-200 ">
                    <img
                        src={image}
                        alt="Imagem do módulo"
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Conteúdo */}
                <div className="p-6 bg-[#383838] h-96 overflow-hidden">
                    <div className="pt-2 flex items-center justify-center text-center flex-col">
                        <h3 className="font-bold text-lg mb-2 text-white break-words" style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>
                            {titulo || ""}
                        </h3>
                        <p className="text-white text-sm break-words" style={{ wordBreak: 'break-word', overflowWrap: 'break-word', maxHeight: 'calc(100% - 2rem)', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {descricao || ""}
                        </p>
                    </div>
                </div>
            </div>
        </button>
    );
};

export default CardModulo;
