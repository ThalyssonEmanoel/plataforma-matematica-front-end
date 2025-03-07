let urlPORT3002 = 'http://localhost:3002';
let urlPORT3000 = 'http://localhost:3000';

describe('Entrando na tela.', () => {
  beforeEach('Realizando login com um usuário valido.', () => {
    cy.viewport(1920, 1080);
    //Login no front-end  
    cy.visit(urlPORT3000 + "/login")
  
    cy.login('123456', 'senhatest')
  
    // Verificando se o usuário acessou a tela de modulos.
    cy.url().should('include', '/modulos')
  
    cy.getByData('criarModulo').should('exist').click();
  });

  it('Verificando existência dos componentes da tela de cadastrar módulos.', () => {
    cy.visit(urlPORT3000 + "/modulos/cadastrar");

    cy.getByData('spin-green-loding').should('exist');

    cy.getByData('nav-menu').within(() => {
      cy.get('li').first().find('img')
      cy.get('li').last().find('a').should('contain', 'Criando Módulo')
        .and('have.class', 'border-b-4')
        .and('have.class', 'border-verde');
    });

    cy.getByData("input-titulo").should('exist');
    cy.getByData('input-descricao').should('exist');
    cy.getByData('input-imagem').should('exist');
    cy.getByData('select-turma-id').should('exist').click();
    cy.getByData('select-item-1').should('exist');
    cy.getByData('select-item-2').should('exist');
    cy.getByData('select-item-3').should('exist');
    cy.getByData('select-item-4').should('exist');
    cy.getByData('btn-criar-modulo').should('exist');

    cy.getByData('card-criar-modulo').within(() => {
      cy.get('h3').should('contain', 'Título do Módulo');
      cy.get('p').should('contain', 'Descrição do módulo.');
      cy.get('img').should('have.attr', 'src').should('include', '/random_people.jpg');
    });
  });
});
