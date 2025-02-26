"use client";

import { useQuery } from "@tanstack/react-query";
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
import FormCriarUsuarios from "@/components/FormCriarUsuarios";
import Footer from "@/components/Footer";

export default function Example() {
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

  if (isLoading) {
    return (
      <main className="flex items-center justify-center h-screen">
        <div className="border-t-4 border-verde border-solid w-16 h-16 rounded-full animate-spin"></div>
      </main>
    );
  }

  if (error) return <span>Ocorreu um erro: {error.message}</span>;

  return (
    <div className=" min-h-screen flex flex-col gap-4">
      <Header
        texto={{}}
        link={{}}
        mainPage="usuarios"
      />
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
                  className="btn h-10 border border-cinza_c2 bg-verde rounded-md text-sm shadow-xl
              hover:text-white hover:bg-verde_escuro duration-300 w-[160px] text-black mt-5 "
                  onClick={() => setIsModalOpen(true)}
                >
                  Cadastrar Usuário
                </Button>
              </div>
            </Form>
            <div className="max-w-screen-xl w-full mt-12">
              <Table className="text-lg">
                <TableHeader>
                  <TableRow>
                    <TableHead className="max-w-[500px]">Nome</TableHead>
                    <TableHead >Matrícula</TableHead>
                    <TableHead className="max-w-[500px]">Status</TableHead>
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
        <FormCriarUsuarios isOpen={isModalOpen} fecharModal={() => setIsModalOpen(false)} />


      </div>
      <Footer />
    </div>
  );
}
