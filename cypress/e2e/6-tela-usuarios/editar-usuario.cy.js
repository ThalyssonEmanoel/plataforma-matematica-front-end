import { faker } from '@faker-js/faker';
let urlPORT3000 = 'http://localhost:3000';
describe('Testando os caminhos felizes.', () => {
  let authToken;

  let resultadoGetNome;
  let resultadoGetMatricula;
  let resultadoGetActive;
  let resultadoGetTotal;

  const nome = faker.person.firstName();
  const matricula = Math.floor(Math.random() * (999999999999999 - 1000000000000 + 1)) + 1000000000000;
  const options = ["Ativo", "Inativo"];
  const randomOptions = faker.helpers.arrayElement(options);
  describe('Editando um usuário.', () => {
    beforeEach('Realizando login com um usuário válido.', () => {
      cy.viewport(1920, 1080);
      //Login no front-end  
      cy.visit(urlPORT3000 + "/login")
      cy.login('123456', 'senhatest')
      // Verificando se o usuário acessou a tela de modulos.
      cy.wait(2000)
      cy.url().should('include', '/modulos')

      //Login no back-end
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
        url: 'http://localhost:3051/usuario',
        headers: {
          'Authorization': `Bearer ${authToken}`, // Usar o token obtido no login
        },
      }).then((response) => {
        // Valida se a resposta não é nula e contém dados
        expect(response.body.data).to.not.be.null;
        expect(response.body.data).to.be.an('array').that.is.not.empty;
  
        // Armazena os dados do usuario para uso posterior
        resultadoGetTotal = response.body.total;
        console.log("Total"+resultadoGetTotal);
        resultadoGetNome = response.body.data[0].nome;
        console.log("Nome do usuário"+resultadoGetNome);
        
        resultadoGetMatricula = response.body.data[0].matricula;
        resultadoGetActive = response.body.data[0].active;
  
      });
    });
    it('Editando usuário...', () => {
      cy.viewport(1920, 1080)
      cy.visit(urlPORT3000 + "/modulos")

      cy.get('ul[data-test="nav-menu"] li a').contains('Usuários').click();
      cy.wait(1000)
      cy.getByData('paginaUsuarios').should('exist');
      cy.getByData(`botaoEditarUsuario-${resultadoGetTotal}`)
      .should('exist')
      .click();
      cy.getByData('inputEditarNome').clear().type(nome);
      cy.getByData('inputEditarMatricula').clear().type(matricula);
      cy.getByData('selectEditarStatus').select(randomOptions);
      cy.getByData(`botaoSalvarEdicao`).should('exist').click();

      cy.wait(1000);
      cy.get('ol')
      .find('li') 
      .should('exist') 
      .and('have.class', 'bg-green-500') 
      .and('contain.text', 'Usuário atualizado com sucesso.');
    });
    it('Listando na API', () => {
      // Realiza a requisição GET para a rota '/transacoes' usando o token de autenticação
      cy.request({
        method: 'GET',
        url: 'http://localhost:3051/usuario',
        headers: {
          'Authorization': `Bearer ${authToken}`, // Usar o token obtido no login
        },
      }).then((response) => {
        // Valida se a resposta não é nula e contém dados
        expect(response.body.data).to.not.be.null;
        expect(response.body.data).to.be.an('array').that.is.not.empty;
  
        // Armazena os dados do usuario para uso posterior
        resultadoGetTotal = response.body.total;
        console.log("Total"+resultadoGetTotal);
        resultadoGetNome = response.body.data[0].nome;
        console.log("Nome do usuário"+resultadoGetNome);
        
        resultadoGetMatricula = response.body.data[0].matricula;
        resultadoGetActive = response.body.data[0].active;
  
      });
    });
    it('Listando usuários no front-end e comparando resultados com a API', () => {
      cy.viewport(1920, 1080);
  
      cy.get('ul[data-test="nav-menu"] li a').contains('Usuários').click();
      cy.getByData('paginaUsuarios').should('exist');
      // Comparando os dados do usuário da tabela com os dados da API
      cy.getByData(`nomeUsuario-${resultadoGetTotal}`).should("contain.text", resultadoGetNome);
      cy.getByData(`matriculaUsuario-${resultadoGetTotal}`).should("contain.text", resultadoGetMatricula);
      cy.getByData(`statusUsuario-${resultadoGetTotal}`).should("contain.text", resultadoGetActive ? 'Ativo' : 'Inativo');
    });
  });
});