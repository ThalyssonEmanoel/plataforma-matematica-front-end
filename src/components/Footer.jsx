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
            className="w-22 h-8
            "
          />
        </div>
        {/* Texto central */}
        <span className="text-center text-gray-400 text-sm">
          Aprimore suas habilidades e supere desafios matemáticos com confiança
        </span>
        {/* Logos à direita */}
        <div className="flex items-center space-x-4">
          <img
            src="/ifrologob.png"
            alt="Instituto Federal Rondônia"
            className="h-12"
          />
          <img
            src="/fsl.jpeg"
            alt="FSLab"
            className="h-8"
          />
        </div>
      </div>
      <div className="container mx-auto mt-4 text-center text-gray-400 text-sm">
        Copyright © 2025. Todos os direitos reservados aos desenvolvedores. 
        <a 
          href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-blue-500 hover:text-green-500 ml-1"
        >
          Saiba mais
        </a>
      </div>
    </footer>
  );
};

const App = () => {
  return (
    <div>
      {/* Conteúdo principal */}
      <main className="flex-grow">
      </main>
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
