let urlPORT3002 = 'http://localhost:3002';
let urlPORT3000 = 'http://localhost:3000';

describe('Testando os caminhos felizes.', () => {
  let authToken;

  let resultadotitulo;
  let resultadoDescricao;
  let resultadoImagem;

  beforeEach('Realizando login com um usuário valido.', () => {
    cy.viewport(1920, 1080);
    cy.request({
      method: 'POST',
      url: 'http://localhost:3051/login',
      headers: {
        'Content-Type': 'application/json',
      },
      body: {
        matricula: "123456",
        senha: "senhatest"
      }
    }).then((response) => {
      authToken = response.body.data.access_token;
      expect(authToken).is.not.null;
    });
  });
  it("Deve obter a lista o estoque do almoxarifado", () => {
    // Realiza a requisição GET para a rota '/transacoes' usando o token de autenticação
    cy.request({
      method: 'GET',
      url: 'http://localhost:3051/modulo',
      headers: {
        'Authorization': `Bearer ${authToken}`, // Usar o token obtido no login
      },
    }).then((response) => {
      // Valida se a resposta não é nula e contém dados
      expect(response.body.data).to.not.be.null;
      expect(response.body.data).to.be.an('array').that.is.not.empty; // Verifica se é um array e não está vazio

      // Armazena os dados do primeiro usuario para uso posterior
      resultadotitulo = response.body.data[0].titulo;
      resultadoDescricao = response.body.data[0].descricao;
      resultadoImagem = response.body.data[0].image;

      console.log("Titulo", resultadotitulo);
      console.log("Descricao", resultadoDescricao);
      console.log("Imagem", resultadoImagem);      
    });
  });
});
