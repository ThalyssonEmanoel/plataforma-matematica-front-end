describe('Caso de uso de Usuário', () => {
    beforeEach('Realizando login com um usuário valido.', () => {

        cy.intercept('POST', 'http://localhost:3051/login').as('postRequest');

        cy.visit('http://localhost:3000/login')

        cy.getByData('inputMatricula').type('123456')
        cy.getByData('inputSenha').type('senhatest')
        cy.getByData('form-submit').click()

        cy.wait('@postRequest').then((interception) => {
            expect(interception.response.statusCode).to.eq(200);

            expect(interception.response.body).to.have.property('error', false);
        });

        // Verificando se o usuário acessou a tela de modulos.
        cy.url().should('include', '/modulos')
    })

    it("Caminho feliz, filtrando e acessando uma aula.", ()=>{
        cy.getByData('filtrarAno').click() 
        cy.wait(500)
        cy.get('[data-test="2º Ano"]').should("be.visible")
        cy.get('[data-test="2º Ano"]').click()

        cy.getByData("input-buscar").type("Geometria Básica")
        cy.contains("Geometria Básica").should("be.visible")

        cy.getByData("modulo-3").should("be.visible")
        cy.getByData("modulo-3").click()
        cy.url().should('include', '/aula?modulo_id=3')

        cy.getByData("modal-aula-1").click()

        cy.getByData('aula-titulo').should("be.visible").contains("Geometria Plana: Áreas e Perímetros de Figuras Planas")
    })

    it.only ("Caminho feliz, filtrando e acessando uma aula.", ()=>{
        cy.getByData('filtrarAno').click() 
        cy.wait(500)
        cy.get('[data-test="2º Ano"]').should("be.visible")
        cy.get('[data-test="2º Ano"]').click()

        cy.getByData("input-buscar").type("Geometria Básica")
        cy.contains("Geometria Básica").should("be.visible")

        cy.getByData("modulo-3").should("be.visible")
        cy.getByData("modulo-3").click()
        cy.url().should('include', '/aula?modulo_id=3')

        cy.getByData("modal-aula-1").click()

        cy.getByData('aula-titulo').should("be.visible").contains("Geometria Plana: Áreas e Perímetros de Figuras Planas")
    })

})


