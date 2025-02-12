import { useState } from "react";
import Image from "next/image";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";
import ConfirmModal from "@/components/ConfirmModal";
import FormModalAulaAtz from "./FormModalAulaAtz";
import { fetchApi } from "@/utils/fetchApi";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast"



export default function ListAulas({ modulo_id, dataAula, page, setPage, totalPages }) {

    const queryClient = useQueryClient()
    const { toast } = useToast()

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isAula, setIsAula] = useState({});

    const handleOpenModal = (dadosAula) => {
        setIsModalOpen(true);
        setIsAula(dadosAula)
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const [showModal, setShowModal] = useState(false);
    const [selectedAula, setSelectedAula] = useState(null);

    if (!dataAula || !dataAula.data) return null;

    const handleDeleteClick = (aula) => {
        setSelectedAula(aula);
        setShowModal(true);
    };

    const handleConfirmDelete = async () => {
        if (selectedAula) {
            try {
                const response = await fetchApi(
                    `${process.env.NEXT_PUBLIC_API_URL}aula/${selectedAula.id}`,
                    "DELETE",
                    {},
                    process.env.NEXT_PUBLIC_PROFESSOR_TOKEN
                );

                if (!response.error) {
                    queryClient.invalidateQueries(["getAulaGerenciar"])
                    toast({
                        title: "Aula apagada com sucesso.",
                        description: "",
                        className: "bg-green-500 text-white text-xl",
                      })
                } else {
                    toast({
                        title: "Erro ou tentar apagar a aula.",
                        description: "",
                        className: "bg-red-500 text-white text-xl",
                      })
                }
            } catch (error) {
                console.error("Erro ao excluir a aula:", error);
                toast({
                    title: "Erro ou tentar apagar a aula.",
                    description: "",
                    className: "bg-red-500 text-white text-xl",
                  })
            }
        }
        setShowModal(false);
        setSelectedAula(null);
    };

    const handlePrevious = () => {
        if (page > 1) setPage(page - 1);
    };

    const handleNext = () => {
        if (page < totalPages) setPage(page + 1);
    };

    if (dataAula.data.aulas == null) {
        return (
            <div className="w-full flex items-center justify-center">
                <div className="w-7/12 flex items-center justify-center border-b-2">
                    <p className="text-xl">Módulo sem aulas</p>
                </div>
            </div>)
    }

    return (
        <div className="w-full flex items-center justify-center">
            <div className="w-7/12">
                {dataAula.data.aulas.map((aula) => (
                    <div key={aula.id} className="flex items-center justify-between p-3 border-b-2">
                        <div>
                            <p data-test={"titulo-aula-" + aula.id} className="text-base">{aula.titulo}</p>
                        </div>
                        <div className="flex gap-2">
                            <button data-test={"atualizar-aula-"+aula.id} onClick={() => handleOpenModal(aula)}>
                                <Image src="/lapis.png" alt="editar aula" width={20} height={20} />
                            </button>
                            <button data-test={"deletar-aula-"+aula.id} onClick={() => handleDeleteClick(aula)}>
                                <Image src="/lixeira.png" alt="deletar aula" width={22} height={22} />
                            </button>
                        </div>
                    </div>
                ))}

                <Pagination className="mt-4">
                    <PaginationContent>
                        <PaginationItem>
                            <PaginationPrevious onClick={handlePrevious} disabled={page === 1} />
                        </PaginationItem>
                        {[...Array(totalPages)].map((_, index) => (
                            <PaginationItem key={index}>
                                <PaginationLink
                                    href="#"
                                    onClick={() => setPage(index + 1)}
                                    className={page === index + 1 ? "active" : ""}
                                    data-test={"pagina-"+index}
                                >
                                    {index + 1}
                                </PaginationLink>
                            </PaginationItem>
                        ))}
                        <PaginationItem>
                            <PaginationNext onClick={handleNext} disabled={page === totalPages} />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>


                {isModalOpen &&
                    <div className="p-8">
                        <FormModalAulaAtz
                            modulo_id={modulo_id}
                            aula={isAula}
                            isOpen={true}
                            fecharModal={handleCloseModal}
                        >
                        </FormModalAulaAtz>
                    </div>
                }

                {showModal && (
                    <ConfirmModal
                        title="Confirmar Exclusão"
                        message={`Tem certeza de que deseja excluir a aula "${selectedAula?.titulo}"?`}
                        onCancel={() => setShowModal(false)}
                        onConfirm={handleConfirmDelete}
                    />
                )}
            </div>
        </div>
    );
}
