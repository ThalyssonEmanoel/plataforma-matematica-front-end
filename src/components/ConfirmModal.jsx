export default function ConfirmModal({ title, message, onCancel, onConfirm }) {
    return (
        <div data-test="modalConfirmacao" className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-1/4">
                <h2 data-test="tituloConfirmacao" className="text-xl font-bold mb-4">{title}</h2>
                <p className="mb-5 text-justify">{message}</p>
                <div className="flex justify-end gap-4">
                    <button
                        onClick={onCancel}
                        className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                    >
                        Cancelar
                    </button>
                    <button
                        data-test="buttonApagar"
                        onClick={onConfirm}
                        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                        Apagar
                    </button>
                </div>
            </div>
        </div>
    );
}
