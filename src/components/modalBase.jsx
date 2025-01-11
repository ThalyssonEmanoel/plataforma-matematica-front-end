import React from "react";
import Image from "next/image";
import Button from "./button";

export default function ModalBase({ children, isOpen, onClose, title, buttonText, onButtonClick }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 flex justify-end ">
            <div className="w-1/3 bg-neutral-800 h-full shadow-lg flex flex-col p-3 border-l-[1px]">
                <div className="p-4 flex items-center justify-between">
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700"
                    >
                        <Image src="/x-branco.png" alt="editar aula" width={22} height={22} />
                    </button>
                </div>

                <div className="flex-1 p-4 flex flex-col justify-center items-center">
                    <h2 className="text-white text-xl">{title}</h2>
                    <div>
                        {children}
                    </div>
                    <Button texto={buttonText} largura="10rem" onClick={onButtonClick} ></Button>
                </div>
            </div>
        </div>
    );
}
