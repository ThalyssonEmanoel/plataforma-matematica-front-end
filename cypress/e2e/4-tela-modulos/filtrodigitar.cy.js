describe('Testando a atualização de um módulo.', () => {

  beforeEach('Realizando login com um usuário valido.', () => {
    cy.visit('http://localhost:3000/login');
    cy.viewport(1920, 1080);
    cy.getByData('inputMatricula').type('123456');
    cy.getByData('inputSenha').type('senhatest');
    cy.getByData('form-submit').click();

    // Verificando se o usuário acessou a tela de módulos.
    cy.url().should('include', '/modulos');
  });
  it('digita alguma coisa para filtrar o modulo', () => {

    cy.get('[data-test="input-buscar"]').type('intrudução');

      });
    });