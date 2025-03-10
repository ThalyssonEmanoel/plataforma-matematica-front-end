let urlPORT3002 = 'http://localhost:3002';
let urlPORT3000 = 'http://localhost:3000';
describe('Página 1.', () => {
  let authToken;

  let resultadoGetNome;
  let resultadoGetMatricula;
  let resultadoGetActive;
  let resultadoGetTotal;
  

  beforeEach('Realizando login com um usuário válido.', () => {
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
  it('Listando na API', () => {
    // Realiza a requisição GET para a rota '/transacoes' usando o token de autenticação
    cy.request({
      method: 'GET',
      url: 'http://localhost:3051/usuario?page=1',
      headers: {
        'Authorization': `Bearer ${authToken}`, // Usar o token obtido no login
      },
    }).then((response) => {
      // Valida se a resposta não é nula e contém dados
      expect(response.body.data).to.not.be.null;
      expect(response.body.data).to.be.an('array').that.is.not.empty;

      // Armazena os dados do usuario para uso posterior
      resultadoGetTotal = response.body.total;
      resultadoGetNome = response.body.data[0].nome;
      resultadoGetMatricula = response.body.data[0].matricula;
      resultadoGetActive = response.body.data[0].active;

    });
  });
  it('Listando usuários no front-end e comparando resultados com a API', () => {
    cy.viewport(1920, 1080);
    //Login no front-end  
    cy.visit(urlPORT3000 + "/login")
    cy.login('123456', 'senhatest')
    // Verificando se o usuário acessou a tela de modulos.
    cy.url().should('include', '/modulos')

    cy.get('ul[data-test="nav-menu"] li a').contains('Usuários').click();
    cy.getByData('paginaUsuarios').should('exist');
    // Comparando os dados do usuário da tabela com os dados da API
    cy.getByData(`nomeUsuario-${resultadoGetTotal}`).should("contain.text", resultadoGetNome);
    cy.getByData(`matriculaUsuario-${resultadoGetTotal}`).should("contain.text", resultadoGetMatricula);
    cy.getByData(`statusUsuario-${resultadoGetTotal}`).should("contain.text", resultadoGetActive ? 'Ativo' : 'Inativo');
  });
});