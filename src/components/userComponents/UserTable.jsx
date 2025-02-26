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
      <Table className="text-lg" data-test="tabelaUsuarios">
        <TableHeader data-test="cabecalhoTabelaUsuarios">
          <TableRow>
            <TableHead data-test="colunaNome" className="w-1/4">Nome</TableHead>
            <TableHead data-test="colunaMatricula" className="w-1/4">Matrícula</TableHead>
            <TableHead data-test="colunaStatus" className="w-1/4">Status</TableHead>
            <TableHead data-test="colunaEditar" className="w-1/4">Editar</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody data-test="corpoTabelaUsuarios">
          {paginatedData &&
            paginatedData.map((usuario) => (
              <TableRow key={usuario.id} className="text-base" data-test={`linhaUsuario-${usuario.id}`}>
                <TableCell className="font-medium w-1/4" data-test={`nomeUsuario-${usuario.id}`}>{usuario.nome}</TableCell>
                <TableCell data-test={`matriculaUsuario-${usuario.id}`} className="w-1/4">{usuario.matricula}</TableCell>
                <TableCell data-test={`statusUsuario-${usuario.id}`} className="w-1/4">{usuario.active ? "Ativo" : "Inativo"}</TableCell>
                <TableCell className="w-1/4">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEdit(usuario.id)}
                      className="hover:bg-gray-100 transition-colors duration-200 relative"
                      data-test={`botaoEditarUsuario-${usuario.id}`}
                    >
                      <Settings className="h-4 w-4" />
                    </Button>
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    );
  };