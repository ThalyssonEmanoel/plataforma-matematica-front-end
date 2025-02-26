// components/EditUserModal.jsx
import { Button } from "@/components/ui/button";
import ModalBase from "@/components/modalBase";

export const EditUserModal = ({ isOpen, onClose, selectedEditUsuario, setSelectedEditUsuario, handleSaveEdit }) => {
  return (
    <ModalBase isOpen={isOpen} onClose={onClose} title="Editar Usuário">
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
  );
};