import React from "react";

const InputFiltro = () => {
    return (
        <div className="border border-gray-300 rounded-md w-44 p-1 flex items-center">
            <input
                type="text"
                placeholder="Filtrar por ano"
                className="w-full outline-none text-gray-700 text-sm"
            />
        </div>
    );
};

export default InputFiltro;
