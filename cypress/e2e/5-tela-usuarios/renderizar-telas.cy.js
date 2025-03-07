describe('Testando os caminhos felizes.', () => {
  it('Realizando login com um usuário valido.', () => {

    cy.intercept('POST', 'http://localhost:3051/login').as('postRequest');

    cy.visit('http://localhost:3002/login')//3000

    cy.login('123456', 'senhatest')

    cy.wait(1000)

    cy.wait('@postRequest').then((interception) => {
      expect(interception.response.statusCode).to.eq(200);

      expect(interception.response.body).to.have.property('error', false);
    });

    cy.url().should('include', '/modulos')

    cy.getByData('nav-menu').find('li a').contains('Usuários').should('exist');
  });
  it('Adentrando a tela de usuário e visualizando informações.', () => {
    cy.viewport(1920, 1080)
    cy.visit('http://localhost:3002/modulos')
    cy.get('ul[data-test="nav-menu"] li a').contains('Usuários').click();
    cy.wait(1000)
    cy.get('ul[data-test="nav-menu"] li a').contains('Usuários').should('have.class', 'border-verde');
    cy.getByData('paginaUsuarios').should('exist');
    cy.getByData('tituloUsuarios').should('exist');
    cy.getByData('tituloUsuarios').contains('Usuários');
    cy.getByData('labelFiltroNome').should('exist');
    cy.getByData('inputFiltroNome').should('exist').and('have.attr', 'placeholder', 'Ex: Ana Souza');
    cy.getByData('labelFiltroStatus').should('exist');
    cy.get('input[name="matricula"]').should('exist').and('have.attr', 'placeholder', 'Ex: 2023102270006');
    cy.get('button[role="combobox"]').should('exist').and('contain', 'Selecione');
    cy.getByData('botaoCadastrarUsuario').should('exist').and('contain', 'Cadastrar Usuario');

    cy.get('table[data-test="tabelaUsuarios"]').should('exist');
    cy.get('thead[data-test="cabecalhoTabelaUsuarios"]').within(() => {
      cy.get('th[data-test="colunaNome"]').should('contain', 'Nome');
      cy.get('th[data-test="colunaMatricula"]').should('contain', 'Matrícula');
      cy.get('th[data-test="colunaStatus"]').should('contain', 'Status');
      cy.get('th[data-test="colunaEditar"]').should('contain', 'Editar');
    });

    cy.get('nav[data-test="paginacaoUsuarios"]').within(() => {
      cy.get('a[data-test="botaoPaginaAnterior"]').should('exist');
      cy.get('a[data-test="pagina-1"]').should('exist');
      cy.get('a[data-test="pagina-2"]').should('exist');
      cy.get('a[data-test="botaoProximaPagina"]').should('exist');
    });

    cy.get('footer').should('exist');
    cy.get('footer').within(() => {
      cy.get('img[alt="Logo 4M"]').should('exist');
      cy.get('img[alt="FSLab"]').should('exist');
      cy.get('img[alt="Instituto Federal Rondônia"]').should('exist');
      cy.contains('Aprimore suas habilidades e supere desafios matemáticos com confiança').should('exist');
      cy.contains('Copyright © 2025. Todos os direitos reservados aos desenvolvedores.').should('exist');
      cy.contains('Saiba mais').should('have.attr', 'href', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ').click();
    });
  });
});