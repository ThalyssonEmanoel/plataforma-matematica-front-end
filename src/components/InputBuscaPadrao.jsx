import React from "react";

const InputBusca = ({ value, onChange }) => {
    return (
        <div className="border border-gray-300 rounded-lg w-full max-w-lg p-2">
            <input
                type="text"
                data-test="input-buscar"
                placeholder="Buscar"
                className="w-full outline-none text-gray-700"
                value={value} // Valor controlado
                onChange={onChange} // Função para atualizar o valor
            />
        </div>
    );
};

export default InputBusca;