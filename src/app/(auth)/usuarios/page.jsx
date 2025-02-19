'use client'

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";
import Header from "@/components/nav-menu";
import { Input } from "@/components/ui/input";
import { Form, FormField, FormItem, FormLabel, FormControl } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { useState } from "react";
import { Edit, Trash } from "lucide-react"; // Ícones de editar e excluir
import ConfirmModal from "@/components/ConfirmModal"; // Modal de confirmação
import { useToast } from "@/hooks/use-toast"; // Para exibir notificações

export default function Example() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { isLoading, error, data } = useQuery({
    queryKey: ['repoData'],
    queryFn: async () => {
      const response = await fetchApi(process.env.NEXT_PUBLIC_API_URL + 'usuario');

      if (response.isError) {
        throw response;
      } else {
        // Filtra apenas usuários ativos
        const usuariosAtivos = response.data.filter(usuario => usuario.active);
        return { ...response, data: usuariosAtivos };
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

  const usersPerPage = 10;

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const filteredData = data?.data?.filter(usuario =>
    usuario.nome.toLowerCase().includes(searchNome.toLowerCase()) &&
    usuario.matricula.toLowerCase().includes(searchMat.toLowerCase()) &&
    (searchStatus === "" || usuario.active.toString() === searchStatus)
  );

  const paginatedData = filteredData?.slice(
    (currentPage - 1) * usersPerPage,
    currentPage * usersPerPage
  );

  const totalPages = Math.ceil((filteredData?.length || 0) / usersPerPage);

  // Estado para o modal de confirmação de exclusão
  const [showModal, setShowModal] = useState(false);
  const [selectedUsuario, setSelectedUsuario] = useState(null);

  // Estado para o modal de edição
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedEditUsuario, setSelectedEditUsuario] = useState(null);

  // Função para abrir o modal de exclusão
  const handleDeleteClick = (usuario) => {
    setSelectedUsuario(usuario);
    setShowModal(true);
  };

  // Função para confirmar a exclusão (desativação)
  const handleConfirmDelete = async () => {
    if (selectedUsuario) {
      try {
        console.log("ID do usuário a ser desativado:", selectedUsuario.id); // Log do ID
        const response = await fetchApi(
          `${process.env.NEXT_PUBLIC_API_URL}usuario/${selectedUsuario.id}`,
          "PATCH", // Usar PATCH para desativar
          { active: false }, // Define o usuário como inativo
          process.env.NEXT_PUBLIC_PROFESSOR_TOKEN
        );

        console.log("Resposta da API (desativação):", response); // Log da resposta
        if (!response.error) {
          queryClient.invalidateQueries(["repoData"]); // Atualiza a lista de usuários
          toast({
            title: "Usuário desativado com sucesso.",
            description: "",
            className: "bg-green-500 text-white text-xl",
          });
        } else {
          toast({
            title: "Erro ao tentar desativar o usuário.",
            description: response.error.message || "Erro desconhecido.",
            className: "bg-red-500 text-white text-xl",
          });
        }
      } catch (error) {
        console.error("Erro ao desativar o usuário:", error);
        toast({
          title: "Erro ao tentar desativar o usuário.",
          description: error.message || "Erro desconhecido.",
          className: "bg-red-500 text-white text-xl",
        });
      }
    }
    setShowModal(false);
    setSelectedUsuario(null);
  };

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
      console.log("Dados enviados para edição:", updatedUsuario); // Log dos dados
      const response = await fetchApi(
        `${process.env.NEXT_PUBLIC_API_URL}usuario/${updatedUsuario.id}`,
        "PATCH", // Usar PATCH para editar
        updatedUsuario,
        process.env.NEXT_PUBLIC_PROFESSOR_TOKEN
      );

      console.log("Resposta da API (edição):", response); // Log da resposta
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

  if (error) return <span>Ocorreu um erro: {error.message}</span>

  return (
    <div className="flex flex-col gap-4">
      <Header
        texto={{}}
        link={{}}
        mainPage="usuarios"
      />
      <div className="flex justify-center flex-col items-center pt-10">
        <h1 className="text-5xl pb-10">Usuários</h1>
        <Form {...form}> 
          <div className="flex gap-[35px] border-b-2"> 
            <FormField
              name="nome"
              control={form.control} 
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome</FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      className="w-96 h-[50px] border border-black rounded-md"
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
                      className="w-96 h-[50px] border border-black rounded-md"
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
                    <SelectTrigger className="w-[140px] h-[50px] text-lg mb-2 border border-black rounded-md">
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="true" className="w-[140px] h-[50px]" >Ativo</SelectItem>
                        <SelectItem value="false" className="w-[140px] h-[50px]" >Inativo</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            />
            <Button 
              type="submit" 
              className="btn h-[50px] border border-cinza_c2 bg-verde rounded-md text-sm shadow-xl hover:text-white hover:bg-verde_escuro duration-300 w-[120px] text-black mt-6" 
            >
              Buscar
            </Button>
            <Button 
              type="submit" 
              className="btn h-[50px] border border-cinza_c2 bg-verde rounded-md text-sm shadow-xl hover:text-white hover:bg-verde_escuro duration-300 w-[160px] text-black mt-6 ml-[220px]" 
            >
              Cadastrar Usuario
            </Button>
          </div> 
        </Form>
        <div className="w-[1550px] mt-12">
          <Table className="text-xl">
            <TableHeader>
              <TableRow>
                <TableHead className="w-[800px]">Nome</TableHead>
                <TableHead className="w-[800px]">Matrícula</TableHead>
                <TableHead className="w-[200px]">Status</TableHead>
                <TableHead className="w-[100px]">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData && paginatedData.map((usuario) => (
                <TableRow key={usuario.id}>
                  <TableCell className="font-medium">{usuario.nome}</TableCell>
                  <TableCell>{usuario.matricula}</TableCell>
                  <TableCell>{usuario.active ? 'Ativo' : 'Inativo'}</TableCell>
                  <TableCell className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEdit(usuario.id)} // Função de editar
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteClick(usuario)} // Função de excluir (desativar)
                    >
                      <Trash className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="pt-6 pb-16">
            <Pagination >
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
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
                    onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </div>
      </div>

      {/* Modal de confirmação de exclusão */}
      {showModal && (
        <ConfirmModal
          title="Confirmar Exclusão"
          message={`Tem certeza de que deseja desativar o usuário "${selectedUsuario?.nome}"?`}
          onCancel={() => setShowModal(false)}
          onConfirm={handleConfirmDelete}
        />
      )}

      {/* Modal de edição */}
      {isEditModalOpen && selectedEditUsuario && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-96">
            <h2 className="text-xl font-semibold mb-4">Editar Usuário</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSaveEdit(selectedEditUsuario);
              }}
            >
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium">Nome</label>
                  <input
                    type="text"
                    value={selectedEditUsuario.nome}
                    onChange={(e) =>
                      setSelectedEditUsuario({
                        ...selectedEditUsuario,
                        nome: e.target.value,
                      })
                    }
                    className="w-full p-2 border rounded"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium">Matrícula</label>
                  <input
                    type="text"
                    value={selectedEditUsuario.matricula}
                    onChange={(e) =>
                      setSelectedEditUsuario({
                        ...selectedEditUsuario,
                        matricula: e.target.value,
                      })
                    }
                    className="w-full p-2 border rounded"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium">Status</label>
                  <select
                    value={selectedEditUsuario.active ? "true" : "false"}
                    onChange={(e) =>
                      setSelectedEditUsuario({
                        ...selectedEditUsuario,
                        active: e.target.value === "true",
                      })
                    }
                    className="w-full p-2 border rounded"
                  >
                    <option value="true">Ativo</option>
                    <option value="false">Inativo</option>
                  </select>
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-4">
                <Button type="button" onClick={handleCloseEditModal}>
                  Cancelar
                </Button>
                <Button type="submit">Salvar</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}