describe('Testando os caminhos felizes.', () => {
    it('Testando a renderização da tela', () => {
        cy.visit('http://localhost:3000/login')

        cy.getByData('imagem-m4').should('exist').should('be.visible')

        cy.getByData('formLogin').should('exist').should('be.visible')
        cy.getByData('inputMatricula').should('exist').should('be.visible')
        cy.getByData('inputSenha').should('exist').should('be.visible')
        cy.getByData('checkbox').should('exist').should('be.visible')
        cy.getByData('checkbox').click()
        cy.getByData('button-esqueceu').should('exist').should('be.visible')
        cy.getByData('form-submit').should('exist').should('be.visible')
    })
})

describe('Testando os caminhos tristes.', () => {
    it('tentando realizar login sem passar as credenciais', () => {

        cy.visit('http://localhost:3000/login')

        cy.getByData('form-submit').click()
        cy.getByData('errorMatricula').should('exist').and('have.text', 'Informe a matrícula.')
        cy.getByData('errorSenha').should('exist').and('have.text', 'Informe a senha.')

    })
    
    it('Não deve permitir realizar login com credenciais inválidas.', () => {

        cy.intercept('POST', 'http://localhost:3051/login').as('postRequest');

        cy.visit('http://localhost:3000/login')

        cy.getByData('inputMatricula').type('123457')
        cy.getByData('inputSenha').type('senha-incorreta-123#FD')
        cy.getByData('form-submit').click()

        cy.wait('@postRequest').then((interception) => {
            expect(interception.response.statusCode).to.eq(401);

            expect(interception.response.body).to.have.property('error', true);
        });

        cy.getByData('credenciais-error').should('exist').and('have.text', 'Matrícula ou senha incorretas!')

    })
})

describe('Testando um usuário válido.', () => {
    it('Realizando login com um usuário valido.', () => {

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
})


