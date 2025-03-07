describe('Testando os caminhos não felizes.', () => {

    beforeEach('Realizando login com um usuário valido.', () => {

        cy.visit('http://localhost:3000/login')

        cy.getByData('inputMatricula').type('123456')
        cy.getByData('inputSenha').type('senhatest')
        cy.getByData('form-submit').click()


        // Verificando se o usuário acessou a tela de modulos.
        cy.url().should('include', '/modulos')

    })

    it('Acessando a tela de conteúdo com o id de modulo sendo uma string.', () => {
        cy.visit('http://localhost:3000/aula?modulo_id=sdtr')
        
        cy.getByData('error-modal').should('be.visible')
        cy.getByData('error-codigo').should('exist').and('have.text', 'Código do erro: 400')
        cy.getByData('error-menssage').should('exist').and('have.text', 'Mensagem: ID do módulo deve ser um número')

        cy.getByData("error-modal-button").click()
        cy.wait(500)
        cy.url().should('include', '/modulos')
    })

    it('Acessando buscando arquivos sem passar o id de aula', () => {
        cy.visit('http://localhost:3000/aula?modulo_id=2')

        cy.fixture('arquivosError.json').then((mockData) => {
            cy.intercept('GET', 'http://localhost:3051/arquivos?aula_id=1', {
              statusCode: 200,
              body: mockData,
            }).as('getData');
        });

        cy.wait('@getData').its('response.statusCode').should('eq', 200);

        cy.getByData('error-modal').should('be.visible')
        cy.getByData('error-codigo').should('exist').and('have.text', 'Código do erro: 404')
        cy.getByData('error-menssage').should('exist').and('have.text', 'Mensagem: Nenhum arquivo encontrado.')
        cy.wait(200)
        cy.getByData("error-modal-button").click()
        cy.wait(200)
        cy.url().should('include', '/modulos')
    })
})