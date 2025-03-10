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
  const senha = faker.internet.password();
  const options = ["Aluno", "Professor"];
  const randomOptions = faker.helpers.arrayElement(options);
  describe('Inserindo um novo usuário campo por campo.', () => {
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
    it('Cadastrando usuário...', () => {
      cy.viewport(1920, 1080)
      cy.visit(urlPORT3000 + "/modulos")
      cy.intercept('POST', 'http://localhost:3051/usuario').as('postRequest');


      cy.get('ul[data-test="nav-menu"] li a').contains('Usuários').click();
      cy.wait(1000)
      cy.getByData('paginaUsuarios').should('exist');
      cy.getByData('botaoCadastrarUsuario').should('exist').and('contain', 'Cadastrar Usuario').click();
      cy.getByData('inputNome').should('exist').type(nome);
      cy.getByData('inputMatricula').should('exist').type(matricula);
      cy.getByData('inputSenha').should('exist').type(senha);
      cy.get('[data-test="selectGroup"] button').click();
      cy.get('div[role="option"]').contains(randomOptions).click();

      cy.getByData('cadastrarUsuarioModal').should('be.visible').click();

      cy.get('[datatest="toastSucessoCriarUsuario"]').should('exist').and('contain', 'Usuário criada(o) com sucesso.');

      cy.wait('@postRequest').then((interception) => {
        expect(interception.response.statusCode).to.eq(201);

        expect(interception.response.body).to.have.property('error', false);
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
  describe('Inserindo um novo usuário com CSV.', () => {
    beforeEach('Realizando login com um usuário válido.', () => {
      cy.viewport(1920, 1080);
      //Login no front-end  
      cy.visit(urlPORT3000 + "/login")
      cy.login('123456', 'senhatest')
      // Verificando se o usuário acessou a tela de modulos.
      cy.wait(2000)
      cy.url().should('include', '/modulos')
    });
    it('Cadastrando...', () => {
      cy.viewport(1920, 1080)

      let csvValido = "correto.csv";
      cy.get('ul[data-test="nav-menu"] li a').contains('Usuários').click();
      cy.wait(1000)
      cy.getByData('paginaUsuarios').should('exist');
      cy.getByData('botaoCadastrarUsuario').should('exist').and('contain', 'Cadastrar Usuario').click();
      cy.getByData('labelCadastrarCSV').should('exist').and('contain', 'Cadastrar alunos com CSV').click();
      cy.getByData('inputCSV').attachFile(csvValido, { force: true });
      cy.getByData('botaoRemoverArquivo').should('exist').click();
      cy.getByData('inputCSV').attachFile(csvValido, { force: true });

      cy.wait(2000)
      cy.get('button[type="submit"]').contains('Enviar').click();
      cy.get('[datatest="toastSucessoCriarUsuario"]').should('exist');
    });
  });
});

describe('Testando os caminhos tristes.', () => {
  describe('Inserindo um novo usuário campo por campo.', () => {
    beforeEach('Realizando login com um usuário válido.', () => {
      cy.viewport(1920, 1080);
      //Login no front-end  
      cy.visit(urlPORT3000 + "/login")
      cy.login('123456', 'senhatest')
      // Verificando se o usuário acessou a tela de modulos.
      cy.wait(2000)
      cy.url().should('include', '/modulos')
    });
    it('Tentar cadastrar sem colocar nenhum campo', () => {
      cy.viewport(1920, 1080)
      cy.visit(urlPORT3000 + "/modulos")

      cy.get('ul[data-test="nav-menu"] li a').contains('Usuários').click();
      cy.wait(1000)
      cy.getByData('paginaUsuarios').should('exist');
      cy.getByData('botaoCadastrarUsuario').should('exist').and('contain', 'Cadastrar Usuario').click();
      cy.getByData('cadastrarUsuarioModal').should('be.visible').click();

      cy.getByData('erroNome').should('exist').and('contain', 'Nome é obrigatório.');
      cy.getByData('errorMatricula').should('exist').and('contain', 'A matrícula deve ter no minímo 13 dígitos.');
      cy.getByData('errorSenha').should('exist').and('contain', 'Senha deve ter no minímo 6 dígitos');
      cy.getByData('errorGrupo').should('exist').and('contain', 'Você precisa selecionar um grupo.');
    });
    it('Tentar cadastrar colocando nome maior que 45 caracteres e matrícula maior que 15 caracteres', () => {
      cy.viewport(1920, 1080)
      cy.visit(urlPORT3000 + "/modulos")

      const nome = "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";
      const matricula = "12345678901234567890123456789";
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

      cy.getByData('cadastrarUsuarioModal').should('be.visible').click();
      cy.getByData('erroNome').should('exist').and('contain', 'Nome deve ter no máximo 45 caracteres.');
      cy.getByData('errorMatricula').should('exist').and('contain', 'A matrícula deve ter no máximo 15 caracteres.');
    });
    it('Tentar cadastrar colocando CSV inválido', () => {
      // Verificando se o usuário acessou a tela de modulos.
      cy.wait(2000)
      cy.url().should('include', '/modulos')

      let csvValido = "formatoErrado.csv";
      cy.get('ul[data-test="nav-menu"] li a').contains('Usuários').click();
      cy.wait(1000)
      cy.getByData('paginaUsuarios').should('exist');
      cy.getByData('botaoCadastrarUsuario').should('exist').and('contain', 'Cadastrar Usuario').click();
      cy.getByData('labelCadastrarCSV').should('exist').and('contain', 'Cadastrar alunos com CSV').click();
      cy.getByData('inputCSV').attachFile(csvValido, { force: true });
      cy.getByData('botaoRemoverArquivo').should('exist').click();
      cy.getByData('inputCSV').attachFile(csvValido, { force: true });

      cy.wait(2000)
      cy.get('button[type="submit"]').contains('Enviar').click();
      cy.get('[datatest="toastSucessoCriarUsuario"]').should('exist').contains('Por favor, envie um arquivo CSV válido.');
      cy.wait(5000)
    });
  });
});