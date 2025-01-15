import * as React from "react";

const InputArquivos = React.forwardRef(({ onChange, multiple = false, ...props }, ref) => {
  const handleInputChange = (e) => {
    if (onChange) {
      onChange(e); // Propaga o evento para o formulário
    }
  };

  return (
    <label className="cursor-pointer p-1">
      <img
        src="/mais.png"
        alt="Adicionar arquivos"
        className="h-5 w-5"
      />
      <input
        className="hidden"
        type="file"
        ref={ref}
        multiple={multiple}
        onChange={handleInputChange}
        {...props}
      />
    </label>
  );
});

InputArquivos.displayName = "InputArquivos";

export { InputArquivos };
