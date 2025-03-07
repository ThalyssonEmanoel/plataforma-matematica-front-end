import { faker } from '@faker-js/faker';
let urlPORT3002 = 'http://localhost:3002';
let urlPORT3000 = 'http://localhost:3000';
describe('Testando os caminhos felizes.', () => {
  describe('Inserindo um novo usuário campo por campo.', () => {
    beforeEach('Realizando login com um usuário válido.', () => {
      cy.viewport(1920, 1080);
      //Login no front-end  
      cy.visit(urlPORT3000 + "/login")
      cy.login('123456', 'senhatest')
      // Verificando se o usuário acessou a tela de modulos.
      cy.wait(2000)
      cy.url().should('include', '/modulos')

      cy.getByData('criarModulo').should('exist').click();
    });
    it('Cadastrando Mordecai...', () => {
      // for (let i = 0; i < 2; i++) {
        cy.viewport(1920, 1080)
        cy.visit('http://localhost:3000/modulos')

        const nome = faker.person.firstName();
        const matricula = Math.floor(Math.random() * (999999999999999 - 1000000000000 + 1)) + 1000000000000;
        const senha = faker.internet.password();
        const options = ["Aluno", "Professor"];
        const randomOptions = faker.helpers.arrayElement(options);

        cy.get('ul[data-test="nav-menu"] li a').contains('Usuários').click();
        cy.wait(1000)
        cy.getByData('paginaUsuarios').should('exist');
        cy.getByData('botaoCadastrarUsuario').should('exist').and('contain', 'Cadastrar Usuario').click();
        cy.getByData('inputNome').should('exist').type(nome);
        cy.getByData('inputMatricula').should('exist').type(matricula);
        cy.getByData('inputSenha').should('exist').type(senha);
        cy.get('[data-test="selectGroup"] button').click();
        cy.get('div[role="option"]').contains(randomOptions).click();

        // cy.getByData('cadastrarUsuarioModal').should('be.visible').click();

        // cy.get('[datatest="toastSucessoCriarUsuario"]').should('exist').and('contain', 'Usuário criada(o) com sucesso.');
      // }
    });
  });
  describe('Inserindo um novo usuário com CSV.', () => {
    beforeEach('Realizando login com um usuário válido.', () => {
      cy.viewport(1920, 1080);
      //Login no front-end  
      cy.visit(urlPORT3000 + "/login")
      cy.login('123456', 'senhatest')
      // Verificando se o usuário acessou a tela de modulos.
      cy.wait(2000)
      cy.url().should('include', '/modulos')

      cy.getByData('criarModulo').should('exist').click();
    });
    it('Cadastrando...', () => {
        cy.viewport(1920, 1080)

        let csvValido = "correto.csv"; 
        cy.get('ul[data-test="nav-menu"] li a').contains('Usuários').click();
        cy.wait(1000)
        cy.getByData('paginaUsuarios').should('exist');
        cy.getByData('botaoCadastrarUsuario').should('exist').and('contain', 'Cadastrar Usuario').click();
        cy.getByData('labelCadastrarCSV').should('exist').and('contain', 'Cadastrar alunos com CSV').click();
        cy.getByData('inputCSV').attachFile(csvValido, {force: true});
        cy.getByData('botaoRemoverArquivo').should('exist').click();
        cy.getByData('inputCSV').attachFile(csvValido, {force: true});

        cy.wait(2000)
        cy.get('button[type="submit"]').contains('Enviar').click();
        cy.get('[datatest="toastSucessoCriarUsuario"]').should('exist');
    });
  });
});