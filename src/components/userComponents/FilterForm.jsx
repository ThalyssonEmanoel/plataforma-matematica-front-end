// components/FilterForm.jsx
import { Input } from "@/components/ui/input";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "../ui/button";

export const FilterForm = ({ form, setSearchNome, setSearchMat, setSearchStatus, setCurrentPage, setIsModalOpen }) => {
  return (
    <Form {...form} data-test="formFiltroUsuarios">
      <div className="flex border-b-2 justify-between items-center w-full max-w-screen-xl">
        <div className="flex flex-wrap gap-[35px] justify-center items-center mb-2">
          <FormField
            name="nome"
            control={form.control}
            render={({ field }) => (
              <FormItem>
                <FormLabel data-test="labelFiltroNome">Nome</FormLabel>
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
                    data-test="inputFiltroNome"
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
                <FormLabel className="" data-test="labelFiltroStatus">Status</FormLabel>
                <Select
                  onValueChange={(value) => {
                    field.onChange(value);
                    setSearchStatus(value);
                    setCurrentPage(1);
                  }}
                  value={field.value || ""}
                  data-test="selectFiltroStatus"
                >
                  <SelectTrigger className="w-[130px] h-10 text-base border border-gray-300 rounded-md">
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="true" className="w-[120px] h-10" data-test="selectItemAtivo">
                        Ativo
                      </SelectItem>
                      <SelectItem value="false" className="w-[120px] h-10" data-test="selectItemInativo">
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
          className="btn h-10 border border-cinza_c2 bg-verde rounded-md text-sm shadow-xl hover:text-white hover:bg-verde_escuro duration-300 w-[160px] text-black ml-4 mt-4"
          onClick={() => setIsModalOpen(true)}
          data-test="botaoCadastrarUsuario"
        >
          Cadastrar Usuario
        </Button>
      </div>
    </Form>
  );
};