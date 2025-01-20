import Header from "./nav-menu";

const ModalAulaCarregando = ({ modal }) => {
  return (
    <>
      <main>
        <Header
          texto={{
            nome1: "Módulos",
            nome2: "Usuários",
            nome3: "Conteúdo"
          }}
          link={{
            n1: "/modulos",
            n2: "/usuarios",
            n3: "/aula?modulo_id=2"
          }}
          mainPage="nome3"
        ></Header>
        <div>
          <div className={modal ? "w-3/4 overflow-hidden" : "w-full"}>
            <div className="flex items-center justify-center h-screen">
              <div className="border-t-4 border-verde border-solid w-16 h-16 rounded-full animate-spin"></div>
            </div>
          </div>
          <div className={`fixed top-20 right-0 h-screen w-1/4 bg-white border-l-2 border-gray-200 shadow-lg z-50 ${modal ? "block" : "hidden"}`}>
            <div className="flex items-center justify-between p-9 border-cinza_c2 border-b-2">
            </div>
            <div className="flex items-center justify-center h-screen">
              <div className="border-t-4 border-verde border-solid w-16 h-16 rounded-full animate-spin"></div>
            </div>
          </div>
        </div>
      </main>
    </>

  );
};

export default ModalAulaCarregando;
