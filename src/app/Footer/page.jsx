import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-4">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo à esquerda */}
        <div className="flex items-center space-x-2">
          <img
            src="/4me.png"
            alt="Logo 4M"
            className="h-10"
          />
        </div>
        {/* Texto central */}
        <span className="text-center text-gray-400 text-sm">
          Aprimore suas habilidades e supere desafios matemáticos com confiança
        </span>
        {/* Logos à direita */}
        <div className="flex items-center space-x-4">
          <img
            src="/logotipo-IFRO-portal-principal.png"
            alt="Instituto Federal Rondônia"
            className="h-12"
          />
          <img
            src="/fs.jpeg"
            alt="FSLab"
            className="h-8"
          />
        </div>
      </div>
      <div className="container mx-auto mt-4 text-center text-gray-400 text-sm">
        Copyright © 2025. Todos os direitos reservados.
      </div>
    </footer>
  );
};

const App = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Conteúdo principal */}
      <main className="flex-grow">
        <h1 className="text-center mt-10">Conteúdo da Página</h1>
      </main>
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
