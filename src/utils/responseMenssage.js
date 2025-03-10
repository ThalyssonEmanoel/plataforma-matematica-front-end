import { toast } from "@/hooks/use-toast";

const responseMessage = (status, param = "requisição") => {
  const messages = {
    200: `${param} realizada com sucesso.`,
    201: `${param} criada(o) com sucesso.`,
    204: `${param} processada(o) sem conteúdo.`,
    400: `Problemas com a validação do arquivo ${param}.`,
    401: `Não autorizado para acessar ${param}.`,
    403: `Acesso negado para ${param}.`,
    404: `Rota ${param} não encontrada.`,
    409: `Conflito ao processar ${param}.`,
    500: `Erro interno no servidor ao processar ${param}.`,
    default: `Erro desconhecido ao processar ${param}.`,
  };
  return messages[status] || messages["default"];
};

const showToast = (status, param = "requisição", description = "") => {
  toast({
    title: responseMessage(status, param),
    description,
    className: status >= 200 && status < 300 ? "bg-green-500 text-white text-xl" : "bg-red-500 text-white text-xl",
    datatest: "toastSucessoCriarUsuario",
  });
};

export { responseMessage, showToast };
