let urlPORT3002 = 'http://localhost:3002';
let urlPORT3000 = 'http://localhost:3000';

describe('Testando a tela de cadastrar módulos.', () => {
  describe('Caminho feliz.', () => {
    beforeEach('Realizando login com um usuário válido.', () => {
      cy.viewport(1920, 1080);
      //Login no front-end  
      cy.visit(urlPORT3000 + "/login")
      cy.login('123456', 'senhatest')
      // Verificando se o usuário acessou a tela de modulos.
      cy.url().should('include', '/modulos')

      cy.getByData('criarModulo').should('exist').click();
    });
    it('Cadastrando módulos.', () => {
      cy.visit(urlPORT3000 + "/modulos/cadastrar");

      cy.getByData('input-titulo').should('exist').type('Fazendo o teste do cypress');
      cy.getByData('card-criar-modulo').within(() => {
        cy.get('h3').should('contain', 'Fazendo o teste do cypress');
      });

      cy.getByData('input-descricao').should('exist').type('Sombras dançam em labirintos etéreos...');
      cy.getByData('card-criar-modulo').within(() => {
        cy.get('p').should('contain', 'Sombras dançam em labirintos etéreos...');
      });

      cy.getByData('input-imagem').should('exist').selectFile('cypress/fixtures/random.png', { force: true });
      cy.getByData('card-criar-modulo').within(() => {
        cy.get('img').should('have.attr', 'src').and('include', 'blob:');
      });

      cy.getByData('select-turma-id').should('exist').click();
      cy.getByData('select-item-1').should('exist').click();
      cy.getByData('btn-criar-modulo').should('exist').click();
      cy.getByData('toast-sucesso-criar-modulo').should('contain', 'Módulo criado com sucesso.');
    });
  });

  describe('Testando o caminho infeliz.', () => {
    beforeEach('Realizando login com um usuário válido.', () => {
      cy.viewport(1920, 1080);
      //Login no front-end  
      cy.visit(urlPORT3000 + "/login")

      cy.login('123456', 'senhatest')

      // Verificando se o usuário acessou a tela de modulos.
      cy.url().should('include', '/modulos')

      cy.getByData('criarModulo').should('exist').click();
    });
    it('Deve retornar um erro ao tentar cadastrar um módulo sem preencher os campos.', () => {
      cy.visit(urlPORT3000 + "/modulos/cadastrar");

      cy.getByData('btn-criar-modulo').should('exist').click();

      cy.getByData('msg-erro-titulo-cadastrar-modulo').should('contain', 'Título é obrigatório.');
      cy.getByData('msg-erro-descricao-cadastrar-modulo').should('contain', 'Descrição é obrigatória.');
      cy.getByData('msg-erro-imagem-cadastrar-modulo').should('contain', 'Selecione uma imagem.');
      cy.getByData('msg-erro-turma-cadastrar-modulo').should('contain', 'Você precisa selecionar uma turma.');
    });

    it('Deve retornar um erro ao tentar cadastrar um módulo sem preencher o título.', () => {
      cy.visit(urlPORT3000 + "/modulos/cadastrar");

      cy.getByData('input-descricao').should('exist').type('Sombras dançam em labirintos etéreos...');
      cy.getByData('card-criar-modulo').within(() => {
        cy.get('p').should('contain', 'Sombras dançam em labirintos etéreos...');
      });
      cy.getByData('input-imagem').should('exist').selectFile('cypress/fixtures/random.png', { force: true });
      cy.getByData('card-criar-modulo').within(() => {
        cy.get('img').should('have.attr', 'src').and('include', 'blob:');
      });
      cy.getByData('select-turma-id').should('exist').click();
      cy.getByData('select-item-1').should('exist').click();

      cy.getByData('btn-criar-modulo').should('exist').click();
      cy.getByData('msg-erro-titulo-cadastrar-modulo').should('contain', 'Título é obrigatório.');
    });

    it('Deve retornar um erro ao tentar cadastrar um módulo sem preencher a descrição.', () => {
      cy.visit(urlPORT3000 + "/modulos/cadastrar");

      cy.getByData('input-titulo').should('exist').type('Fazendo o teste do cypress');
      cy.getByData('card-criar-modulo').within(() => {
        cy.get('h3').should('contain', 'Fazendo o teste do cypress');
      });
      cy.getByData('input-imagem').should('exist').selectFile('cypress/fixtures/random.png', { force: true });
      cy.getByData('card-criar-modulo').within(() => {
        cy.get('img').should('have.attr', 'src').and('include', 'blob:');
      });
      cy.getByData('select-turma-id').should('exist').click();
      cy.getByData('select-item-1').should('exist').click();

      cy.getByData('btn-criar-modulo').should('exist').click();
      cy.getByData('msg-erro-descricao-cadastrar-modulo').should('contain', 'Descrição é obrigatória.');
    });

    it('Deve retornar um erro ao tentar cadastrar um módulo sem preencher a imagem.', () => {
      cy.visit(urlPORT3000 + "/modulos/cadastrar");

      cy.getByData('input-titulo').should('exist').type('Fazendo o teste do cypress');
      cy.getByData('card-criar-modulo').within(() => {
        cy.get('h3').should('contain', 'Fazendo o teste do cypress');
      });
      cy.getByData('input-descricao').should('exist').type('Sombras dançam em labirintos etéreos...');
      cy.getByData('card-criar-modulo').within(() => {
        cy.get('p').should('contain', 'Sombras dançam em labirintos etéreos...');
      });
      cy.getByData('select-turma-id').should('exist').click();
      cy.getByData('select-item-1').should('exist').click();

      cy.getByData('btn-criar-modulo').should('exist').click();
      cy.getByData('msg-erro-imagem-cadastrar-modulo').should('contain', 'Selecione uma imagem.');
    });

    it('Deve retornar um erro ao tentar cadastrar um módulo sem preencher a turma.', () => {
      cy.visit(urlPORT3000 + "/modulos/cadastrar");

      cy.getByData('input-titulo').should('exist').type('Fazendo o teste do cypress');
      cy.getByData('card-criar-modulo').within(() => {
        cy.get('h3').should('contain', 'Fazendo o teste do cypress');
      });
      cy.getByData('input-descricao').should('exist').type('Sombras dançam em labirintos etéreos...');
      cy.getByData('card-criar-modulo').within(() => {
        cy.get('p').should('contain', 'Sombras dançam em labirintos etéreos...');
      });
      cy.getByData('input-imagem').should('exist').selectFile('cypress/fixtures/random.png', { force: true });
      cy.getByData('card-criar-modulo').within(() => {
        cy.get('img').should('have.attr', 'src').and('include', 'blob:');
      });

      cy.getByData('btn-criar-modulo').should('exist').click();
      cy.getByData('msg-erro-turma-cadastrar-modulo').should('contain', 'Você precisa selecionar uma turma.');
    });
  });
});