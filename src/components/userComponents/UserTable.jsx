// components/UserTable.jsx
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Settings } from "lucide-react";

export const UserTable = ({ paginatedData, handleEdit }) => {
  return (
    <Table className="text-lg">
      <TableHeader>
        <TableRow>
          <TableHead className="max-w-[500px]">Nome</TableHead>
          <TableHead>Matrícula</TableHead>
          <TableHead className="max-w-[500px]">Status</TableHead>
          <TableHead className="max-w-[100px]">Editar</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {paginatedData &&
          paginatedData.map((usuario) => (
            <TableRow key={usuario.id} className="text-base">
              <TableCell className="font-medium">{usuario.nome}</TableCell>
              <TableCell>{usuario.matricula}</TableCell>
              <TableCell>{usuario.active ? "Ativo" : "Inativo"}</TableCell>
              <TableCell>
                <div className="relative">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleEdit(usuario.id)}
                    className="hover:bg-gray-100 transition-colors duration-200 relative"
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
  );
};