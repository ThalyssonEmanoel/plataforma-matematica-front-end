import React from 'react';
import { useRouter } from 'next/navigation';

const ErrorModal = ({ errorCode, errorMessage, onClose }) => {
  const router = useRouter();

  const handleClose = () => {
    // Redireciona para a página de "modulos" quando o usuário clicar em "Fechar"
    router.push('/modulos');
    // Chama a função onClose (caso seja necessário)
    if (onClose) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-80">
        <h2 className="text-xl font-bold text-red-600">Erro</h2>
        <p className="mt-4 text-sm">Código do erro: <strong>{errorCode}</strong></p>
        <p className="mt-2 text-sm">Mensagem: {errorMessage}</p>
        <div className="mt-4 flex justify-end">
          <button
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            onClick={handleClose}
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorModal;
