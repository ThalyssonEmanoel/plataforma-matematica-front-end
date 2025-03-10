let idAulaCriada

describe('Testando a atualização de um módulo.', () => {

  beforeEach('Realizando login com um usuário valido.', () => {
    cy.viewport(1920, 1080);
    cy.visit('http://localhost:3000/login')

    cy.getByData('inputMatricula').type('123456')
    cy.getByData('inputSenha').type('senhatest')
    cy.getByData('form-submit').click()


    // Verificando se o usuário acessou a tela de modulos.
    cy.url().should('include', '/modulos')

})

  it('Acessando o módulo e o atualizando. caminho feliz.', () => {
    cy.visit('http://localhost:3000/modulos/gerenciar')

    cy.intercept('POST', 'http://localhost:3051/aula/').as('postRequest');

    cy.getByData("filtrarAno").should('exist')
    cy.getByData("filtrarAno").click()
    cy.get('[data-test="1º Ano"]').should('exist')
    cy.get('[data-test="1º Ano"]').click()

    cy.getByData("filtrarModulo").should('exist')
    cy.getByData("filtrarModulo").click()
    cy.get('[data-test="Introdução à Aritmética"]').should('exist')
    cy.get('[data-test="Introdução à Aritmética"]').click()

    cy.getByData("buttonCriarAula").click()

    // valida de o modal foi carregado
    cy.getByData("inputTitulo").should("exist")
    cy.getByData("inputDescricao").should("exist")
    cy.getByData("inputUrl").should("exist")
    cy.getByData("CriarAula").should("exist")

    // atualiza um módulo
    cy.getByData("inputTitulo").clear().type("Nova aula")
    cy.getByData("inputDescricao").clear().type("descrição da nova aula")
    cy.getByData("inputUrl").clear().type("https://www.youtube.com/watch?v=ralJmHG-DII")

    cy.getByData("CriarAula").click()
    cy.getByData("fecharModal").click()


    //valida se a requisição foi bem sucedida
    cy.wait('@postRequest').then((interception) => {
      expect(interception.response.statusCode).to.eq(201)
      expect(interception.response.body).to.have.property('error', false);

      idAulaCriada = interception.response.body.data.id

      cy.getByData(`titulo-aula-${idAulaCriada}`).should('exist').and('have.text', 'Nova aula')
    });

  })

  it('Exclusão da aula criada.', () => {

    cy.visit('http://localhost:3000/modulos/gerenciar')

    cy.wrap(null).then(() => {
      expect(idAulaCriada).to.exist;

      // Intercepta a requisição de exclusão
      cy.intercept('DELETE', `http://localhost:3051/aula/${idAulaCriada}`).as('deleteRequest');

      cy.getByData("filtrarAno").should('exist')
      cy.getByData("filtrarAno").click()
      cy.get('[data-test="1º Ano"]').should('exist')
      cy.get('[data-test="1º Ano"]').click()

      cy.getByData("filtrarModulo").should('exist')
      cy.getByData("filtrarModulo").click()
      cy.get('[data-test="Introdução à Aritmética"]').should('exist')
      cy.get('[data-test="Introdução à Aritmética"]').click()

      cy.getByData(`deletar-aula-${idAulaCriada}`).click();

      // Verifica se o modal de confirmação foi aberto
      cy.getByData(`modalConfirmacao`).should('be.visible')
      cy.getByData(`tituloConfirmacao`).should('be.visible').and('have.text', 'Confirmar Exclusão')
      cy.getByData(`buttonApagar`).click();

      cy.wait('@deleteRequest').then((interception) => {
        expect(interception.response.statusCode).to.eq(200);

        // Valida se a aula foi removida da tela
        cy.getByData(`titulo-aula-${idAulaCriada}`).should('not.exist');
      });
    });
  });
})

describe('Testando a criar aula. (CAMINHO TRISTE)', () => {

  beforeEach('Realizando login com um usuário valido.', () => {
    cy.viewport(1920, 1080);
    cy.visit('http://localhost:3000/login')

    cy.getByData('inputMatricula').type('123456')
    cy.getByData('inputSenha').type('senhatest')
    cy.getByData('form-submit').click()


    // Verificando se o usuário acessou a tela de modulos.
    cy.url().should('include', '/modulos')

})

  it('tentando criar uma aula sem passar os paramentros.', () => {
    cy.visit('http://localhost:3000/modulos/gerenciar')

    cy.intercept('PATCH', 'http://localhost:3051/aula/25').as('patchRequest');

    cy.getByData("filtrarAno").should('exist')
    cy.getByData("filtrarAno").click()
    cy.get('[data-test="1º Ano"]').should('exist')
    cy.get('[data-test="1º Ano"]').click()

    cy.getByData("filtrarModulo").should('exist')
    cy.getByData("filtrarModulo").click()
    cy.get('[data-test="Introdução à Aritmética"]').should('exist')
    cy.get('[data-test="Introdução à Aritmética"]').click()

    // valida de o modal foi carregado
    cy.getByData("buttonCriarAula").click()

    cy.getByData("inputTitulo").should("exist")
    cy.getByData("inputDescricao").should("exist")
    cy.getByData("inputUrl").should("exist")
    cy.getByData("CriarAula").should("exist")

    // deixa os imputs vazios
    cy.getByData("inputTitulo").clear()
    cy.getByData("inputDescricao").clear()
    cy.getByData("inputUrl").clear()

    cy.getByData("CriarAula").click()

    // valida se as mensagens de erro aparecem na tela
    cy.getByData("errorTitulo").should('exist').and('have.text', 'Título é obrigatório.')
    cy.getByData("errorDescricao").should('exist').and('have.text', 'A Descrição é obrigatória.')
    cy.getByData("errorUrl").should('exist').and('have.text', 'O vídeo é obrigatório.')

  })

})
