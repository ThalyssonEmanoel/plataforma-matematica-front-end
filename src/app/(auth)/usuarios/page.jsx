"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";
import Header from "@/components/nav-menu";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import FormCriarUsuarios from "@/components/userComponents/FormCriarUsuarios";
import Footer from "@/components/Footer";
import { FilterForm } from "@/components/userComponents/FilterForm";
import { UserTable } from "@/components/userComponents/UserTable";
import { PaginationComponent } from "@/components/userComponents/PaginationComponent";
import { EditUserModal } from "@/components/userComponents/EditUserModal";

export default function Example() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const [currentPage, setCurrentPage] = useState(1);
  const [searchNome, setSearchNome] = useState("");
  const [searchMat, setSearchMat] = useState("");
  const [searchStatus, setSearchStatus] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedEditUsuario, setSelectedEditUsuario] = useState(null);

  const usersPerPage = 10;

  const { isLoading, error, data } = useQuery({
    queryKey: ["repoData", currentPage, searchNome, searchMat, searchStatus],
    queryFn: async () => {
      const queryParams = new URLSearchParams();
      queryParams.append("page", currentPage);
      if (searchNome) queryParams.append("nome", searchNome);
      if (searchMat) queryParams.append("matricula", searchMat);
      if (searchStatus !== "") queryParams.append("active", searchStatus);

      const response = await fetchApi(
        `${process.env.NEXT_PUBLIC_API_URL}usuario?${queryParams.toString()}`
      );
      console.log("Usuários paginados e ou filtrados: ",response);
      if (response.isError) {
        throw response;
      } else {
        return response;
      }
    },
    keepPreviousData: true,
  });

  const paginatedData = data?.data; 
  const totalPages = Math.ceil((data?.total || 0) / usersPerPage);

  const form = useForm({
    defaultValues: {
      nome: "",
      matricula: "",
      status: "",
    },
  });

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleEdit = (usuarioId) => {
    const usuario = data?.data?.find((u) => u.id === usuarioId);
    if (usuario) {
      setSelectedEditUsuario(usuario);
      setIsEditModalOpen(true);
    }
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
    setSelectedEditUsuario(null);
  };

  const handleSaveEdit = async (updatedUsuario) => {
    try {
      const response = await fetchApi(
        `${process.env.NEXT_PUBLIC_API_URL}usuario/${updatedUsuario.id}`,
        "PATCH",
        updatedUsuario,
      );

      if (!response.error) {
        queryClient.invalidateQueries(["repoData"]);
        toast({
          title: "Usuário atualizado com sucesso.",
          description: "",
          className: "bg-green-500 text-white text-xl",
        });
        handleCloseEditModal();
      } else {
        toast({
          title: "Erro ao tentar atualizar o usuário.",
          description: response.error.message || "Erro desconhecido.",
          className: "bg-red-500 text-white text-xl",
        });
      }
    } catch (error) {
      console.error("Erro ao atualizar o usuário:", error);
      toast({
        title: "Erro ao tentar atualizar o usuário.",
        description: error.message || "Erro desconhecido.",
        className: "bg-red-500 text-white text-xl",
      });
    }
  };

  if (isLoading) {
    return (
      <main className="flex items-center justify-center h-screen" data-test="loadingdCircle">
        <div className="border-t-4 border-verde border-solid w-16 h-16 rounded-full animate-spin"></div>
      </main>
    );
  }

  if (error) return <span>Ocorreu um erro: {error.message}</span>;

  return (
    <div className="min-h-screen flex flex-col gap-4" data-test="paginaUsuarios">
      <Header texto={{}} link={{}} mainPage="usuarios" />
      <div className="flex-grow">
        <div className="flex justify-center items-center w-full">
          <div className="flex justify-center flex-col items-center pt-10 max-w-screen-xl w-full">
            <h1 className="text-5xl pb-10" data-test="tituloUsuarios">Usuários</h1>
            <FilterForm
              form={form}
              setSearchNome={setSearchNome}
              setSearchMat={setSearchMat}
              setSearchStatus={setSearchStatus}
              setCurrentPage={setCurrentPage}
              setIsModalOpen={setIsModalOpen}
            />
            <div className="max-w-screen-xl w-full mt-12">
              <UserTable paginatedData={paginatedData} handleEdit={handleEdit} />
              <div className="pt-6 pb-20">
                <PaginationComponent
                  currentPage={currentPage}
                  totalPages={totalPages}
                  handlePageChange={handlePageChange}
                />
              </div>
            </div>
          </div>
        </div>
        <FormCriarUsuarios
          isOpen={isModalOpen}
          fecharModal={() => setIsModalOpen(false)}
        />
      </div>
      <Footer />
      <EditUserModal
        isOpen={isEditModalOpen}
        onClose={handleCloseEditModal}
        selectedEditUsuario={selectedEditUsuario}
        setSelectedEditUsuario={setSelectedEditUsuario}
        handleSaveEdit={handleSaveEdit}
      />
    </div>
  );
}
