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

        cy.getByData('criarModulo').should('exist').click();
    });

    it('Verificando existência dos componentes da tela de cadastrar módulos.', () => {
        cy.visit('http://localhost:3001/modulos/cadastrar');

        cy.get('[data-test="spin-green-loding"]').should('exist');

        cy.get('[data-test="nav-menu"]').within(() => {
            cy.get('li').first().find('img')
            cy.get('li').last().find('a').should('contain', 'Criando Módulo')
            .and('have.class', 'border-b-4')
            .and('have.class', 'border-verde');
        });

        cy.get('[data-test="input-titulo"]').should('exist');
        cy.get('[data-test="input-descricao"]').should('exist');
        cy.get('[data-test="input-imagem"]').should('exist');
        cy.get('[data-test="select-turma-id"]').should('exist').click();
        cy.get('[data-test="select-item-1"]').should('exist');
        cy.get('[data-test="select-item-2"]').should('exist');
        cy.get('[data-test="select-item-3"]').should('exist'); 
        cy.get('[data-test="select-item-4"]').should('exist');
        cy.get('[data-test="btn-criar-modulo"]').should('exist');

        cy.get('[data-test="card-criar-modulo"]').within(() => {
            cy.get('h3').should('contain', 'Título do Módulo');
            cy.get('p').should('contain', 'Descrição do módulo.');
            cy.get('img').should('have.attr', 'src').should('include', '/random_people.jpg');
        });
    });
});

