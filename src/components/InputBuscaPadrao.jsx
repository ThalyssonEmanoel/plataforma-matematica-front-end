import React from "react";

const InputBusca = () =>{
    return(
        <div className="border border-gray-300 rounded-lg w-full max-w-lg p-2">
            <input
            type="text"
            placeholder="Buscar"
            className="w-full outline-none text-gray-700"
            />
        </div>
    );
};

export default InputBusca;