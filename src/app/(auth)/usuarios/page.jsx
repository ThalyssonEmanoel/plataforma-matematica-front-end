"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";
import Header from "@/components/nav-menu";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { useState } from "react";
import { Settings } from "lucide-react"; // Ícone de engrenagem
import { useToast } from "@/hooks/use-toast"; // Para exibir notificações
import ModalBase from "@/components/modalBase"; // Modal base reutilizável
import FormCriarUsuarios from "@/components/FormCriarUsuarios";
import Footer from "@/components/Footer";

export default function Example() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { isLoading, error, data } = useQuery({
    queryKey: ["repoData"],
    queryFn: async () => {
      const response = await fetchApi(
        process.env.NEXT_PUBLIC_API_URL + "usuario"
      );

      if (response.isError) {
        throw response;
      } else {
        return response;
      }
    },
  });

  const form = useForm({
    defaultValues: {
      nome: "",
      matricula: "",
      status: "",
    },
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [searchNome, setSearchNome] = useState("");
  const [searchMat, setSearchMat] = useState("");
  const [searchStatus, setSearchStatus] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedEditUsuario, setSelectedEditUsuario] = useState(null);

  const usersPerPage = 10;

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const filteredData = data?.data?.filter(
    (usuario) =>
      usuario.nome.toLowerCase().includes(searchNome.toLowerCase()) &&
      usuario.matricula.toLowerCase().includes(searchMat.toLowerCase()) &&
      (searchStatus === "" || usuario.active.toString() === searchStatus)
  );

  const paginatedData = filteredData?.slice(
    (currentPage - 1) * usersPerPage,
    currentPage * usersPerPage
  );

  const totalPages = Math.ceil((filteredData?.length || 0) / usersPerPage);

  // Função para abrir o modal de edição
  const handleEdit = (usuarioId) => {
    const usuario = data?.data?.find((u) => u.id === usuarioId);
    if (usuario) {
      setSelectedEditUsuario(usuario);
      setIsEditModalOpen(true);
    }
  };

  // Função para fechar o modal de edição
  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
    setSelectedEditUsuario(null);
  };

  // Função para salvar as alterações
  const handleSaveEdit = async (updatedUsuario) => {
    try {
      const response = await fetchApi(
        `${process.env.NEXT_PUBLIC_API_URL}usuario/${updatedUsuario.id}`,
        "PATCH", // Usar PATCH para editar
        updatedUsuario,
        process.env.NEXT_PUBLIC_PROFESSOR_TOKEN
      );

      if (!response.error) {
        queryClient.invalidateQueries(["repoData"]); // Atualiza a lista de usuários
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
      <main className="flex items-center justify-center h-screen">
        <div className="border-t-4 border-verde border-solid w-16 h-16 rounded-full animate-spin"></div>
      </main>
    );
  }

  if (error) return <span>Ocorreu um erro: {error.message}</span>;

  return (
    <div className="min-h-screen flex flex-col gap-4">
      <Header texto={{}} link={{}} mainPage="usuarios" />
      <div className="flex-grow">
        <div className="flex justify-center items-center w-full">
          <div className="flex justify-center flex-col items-center pt-10 max-w-screen-xl w-full">
            <h1 className="text-5xl pb-10">Usuários</h1>
            <Form {...form}>
              <div className="flex border-b-2 justify-between items-center w-full max-w-screen-xl">
                <div className="flex flex-wrap gap-[35px] justify-center items-center mb-2">
                  <FormField
                    name="nome"
                    control={form.control}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nome</FormLabel>
                        <FormControl>
                          <Input
                            type="text"
                            className="max-w-96 h-10 border border-gray-300 rounded-md placeholder:text-sm"
                            placeholder="Ex: Ana Souza"
                            {...field}
                            onChange={(e) => {
                              field.onChange(e);
                              setSearchNome(e.target.value);
                              setCurrentPage(1);
                            }}
                            value={field.value || ""}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    name="matricula"
                    control={form.control}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Matrícula</FormLabel>
                        <FormControl>
                          <Input
                            type="text"
                            className="max-w-96 h-10 border border-gray-300 rounded-md placeholder:text-sm"
                            placeholder="Ex: 2023102270006"
                            {...field}
                            onChange={(e) => {
                              field.onChange(e);
                              setSearchMat(e.target.value);
                              setCurrentPage(1);
                            }}
                            value={field.value || ""}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="status"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="">Status</FormLabel>
                        <Select
                          onValueChange={(value) => {
                            field.onChange(value);
                            setSearchStatus(value);
                            setCurrentPage(1);
                          }}
                          value={field.value || ""}
                        >
                          <SelectTrigger className="w-[130px] h-10 text-base border border-gray-300 rounded-md">
                            <SelectValue placeholder="Selecione" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              <SelectItem value="true" className="w-[120px] h-10">
                                Ativo
                              </SelectItem>
                              <SelectItem
                                value="false"
                                className="w-[120px] h-10"
                              >
                                Inativo
                              </SelectItem>
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />
                </div>
                <Button
                  type="button"
                  className="btn h-10 border border-cinza_c2 bg-verde rounded-md text-sm shadow-xl hover:text-white hover:bg-verde_escuro duration-300 w-[160px] text-black mt-5"
                  onClick={() => setIsModalOpen(true)}
                >
                  Cadastrar Usuario
                </Button>
              </div>
            </Form>
            <div className="max-w-screen-xl w-full mt-12">
              <Table className="text-lg">
                <TableHeader>
                  <TableRow>
                    <TableHead className="max-w-[500px]">Nome</TableHead>
                    <TableHead>Matrícula</TableHead>
                    <TableHead className="max-w-[500px]">Status</TableHead>
                    <TableHead className="max-w-[100px]">Editar</TableHead> {/* Alterado de "Ações" para "Editar" */}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedData &&
                    paginatedData.map((usuario) => (
                      <TableRow key={usuario.id} className="text-base">
                        <TableCell className="font-medium">
                          {usuario.nome}
                        </TableCell>
                        <TableCell>{usuario.matricula}</TableCell>
                        <TableCell>
                          {usuario.active ? "Ativo" : "Inativo"}
                        </TableCell>
                        <TableCell>
                          <div className="relative">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleEdit(usuario.id)}
                              className="hover:bg-gray-100 transition-colors duration-200 relative" // Efeito de fundo ao passar o mouse
                              onMouseEnter={(e) => {
                                const tooltip = e.currentTarget.querySelector(".tooltip");
                                tooltip.classList.remove("hidden");
                              }}
                              onMouseLeave={(e) => {
                                const tooltip = e.currentTarget.querySelector(".tooltip");
                                tooltip.classList.add("hidden");
                              }}
                            >
                              <Settings className="h-4 w-4" />
                              <div className="tooltip hidden absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-700 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                                Gerenciar usuário
                              </div>
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
              <div className="pt-6 pb-20">
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious
                        href="#"
                        onClick={() =>
                          handlePageChange(Math.max(currentPage - 1, 1))
                        }
                      />
                    </PaginationItem>
                    {Array.from({ length: totalPages }, (_, index) => (
                      <PaginationItem key={index}>
                        <PaginationLink
                          href="#"
                          isActive={currentPage === index + 1}
                          onClick={() => handlePageChange(index + 1)}
                        >
                          {index + 1}
                        </PaginationLink>
                      </PaginationItem>
                    ))}
                    <PaginationItem>
                      <PaginationNext
                        href="#"
                        onClick={() =>
                          handlePageChange(Math.min(currentPage + 1, totalPages))
                        }
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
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

      {/* Modal de edição usando ModalBase */}
      <ModalBase
        isOpen={isEditModalOpen}
        onClose={handleCloseEditModal}
        title="Editar Usuário"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSaveEdit(selectedEditUsuario);
          }}
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white">Nome</label>
              <input
                type="text"
                value={selectedEditUsuario?.nome || ""}
                onChange={(e) =>
                  setSelectedEditUsuario({
                    ...selectedEditUsuario,
                    nome: e.target.value,
                  })
                }
                className="w-full p-2 border rounded bg-neutral-800 text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white">Matrícula</label>
              <input
                type="text"
                value={selectedEditUsuario?.matricula || ""}
                onChange={(e) =>
                  setSelectedEditUsuario({
                    ...selectedEditUsuario,
                    matricula: e.target.value,
                  })
                }
                className="w-full p-2 border rounded bg-neutral-800 text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white">Status</label>
              <select
                value={selectedEditUsuario?.active ? "true" : "false"}
                onChange={(e) =>
                  setSelectedEditUsuario({
                    ...selectedEditUsuario,
                    active: e.target.value === "true",
                  })
                }
                className="w-full p-2 border rounded bg-neutral-800 text-white"
              >
                <option value="true">Ativo</option>
                <option value="false">Inativo</option>
              </select>
            </div>
          </div>
          <div className="mt-6 flex justify-center">
            <Button
              type="submit"
              className="btn h-[33px] border border-cinza_c2 bg-verde rounded-md text-sm shadow-xl hover:text-white hover:bg-verde_escuro duration-300 w-[160px] text-black"
            >
              Salvar
            </Button>
          </div>
        </form>
      </ModalBase>
    </div>
  );
}