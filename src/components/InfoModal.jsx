import React from 'react';
import { useRouter } from 'next/navigation';

const InfoModal = ({ onClose }) => {
  const router = useRouter();

  const handleClose = () => {
    router.push('/modulos');
    if (onClose) {
      onClose();
    }
  };

  return (
    <div data-test="infoModal" className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-80">
        <h2 className="text-xl font-bold text-verde_escuro ">Ops...</h2>
        <p data-test="infoModal-paragrafo" className="mt-4 text-sm text-gray-700">
          <strong>Ainda não há aulas postadas neste módulo.</strong> Por favor, volte mais tarde ou explore outros módulos disponíveis.
        </p>
        <div className="mt-4 flex justify-end">
          <button
            data-test="infoModal-button"
            className="bg-verde_escuro  text-white px-4 py-2 rounded hover:bg-blue-600"
            onClick={handleClose}
          >
            Voltar
          </button>
        </div>
      </div>
    </div>
  );
};

export default InfoModal;
