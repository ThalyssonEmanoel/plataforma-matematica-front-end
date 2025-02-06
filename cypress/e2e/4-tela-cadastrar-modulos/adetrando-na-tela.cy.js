describe('Testando os caminhos felizes.', () => {
    it('Realizando login com um usuário valido.', () => {

        cy.intercept('POST', 'http://localhost:3051/login').as('postRequest');

        cy.visit('http://localhost:3001/login')//Acessando a página de login com o localhost e a porta 3001, mas o normal é que seja feito na porta 3000

        cy.getByData('inputMatricula').type('123456')
        cy.getByData('inputSenha').type('senhatest')
        cy.getByData('form-submit').click()

        cy.wait('@postRequest').then((interception) => {
            expect(interception.response.statusCode).to.eq(200);

            expect(interception.response.body).to.have.property('error', false);
        });

        cy.url().should('include', '/modulos')

        //inciando chegada ao módulo
        cy.getByData('criarModulo').should('exist').click();
    })
})

