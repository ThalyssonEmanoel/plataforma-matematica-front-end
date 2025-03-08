describe('Testando a atualização de um módulo.', () => {

  beforeEach('Realizando login com um usuário valido.', () => {
    cy.visit('http://localhost:3000/login');

    cy.getByData('inputMatricula').type('123456');
    cy.getByData('inputSenha').type('senhatest');
    cy.getByData('form-submit').click();

    // Verificando se o usuário acessou a tela de módulos.
    cy.url().should('include', '/modulos');
  });
  it('Verificando existência dos componentes da tela de cadastrar módulos.', () => {

  cy.get(':nth-child(1) > .absolute').click();
  
    });
  });

