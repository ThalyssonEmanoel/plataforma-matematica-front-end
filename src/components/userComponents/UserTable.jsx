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
                    >
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    );
  };