describe('Testando o caminho felize.', () => {
    it('Realizando login com um usuário valido.', () => {

        cy.intercept('POST', 'http://localhost:3051/login').as('postRequest');

        cy.visit('http://localhost:3000/login')//Acessando a página de login com o localhost e a porta 3000, mas o normal é que seja feito na porta 3000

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
        cy.visit('http://localhost:3000/modulos/cadastrar');

        cy.get('[data-test="input-titulo"]').should('exist').type('Fazendo o teste do cypress');
        cy.get('[data-test="card-criar-modulo"]').within(() => {
            cy.get('h3').should('contain', 'Fazendo o teste do cypress');
        });

        cy.get('[data-test="input-descricao"]').should('exist').type('Sombras dançam em labirintos etéreos...');
        cy.get('[data-test="card-criar-modulo"]').within(() => {
            cy.get('p').should('contain', 'Sombras dançam em labirintos etéreos...');
        });
        
        cy.get('[data-test="input-imagem"]').should('exist').selectFile('cypress/fixtures/random.png', {force: true});
        cy.get('[data-test="card-criar-modulo"]').within(() => {
            cy.get('img').should('have.attr', 'src').and('include', 'blob:');
        });
        
        cy.get('[data-test="select-turma-id"]').should('exist').click();
        cy.get('[data-test="select-item-1"]').should('exist').click();
        cy.get('[data-test="btn-criar-modulo"]').should('exist');//.click();
    });

    //Fazer o teste de quando o card de mensagem de envio aparecer e verificar se o módulo foi cadastrado indo na tela de módulos
});

describe('Testando o caminho infeliz.', () => {
    it('Deve retornar um erro ao tentar cadastrar um módulo sem preencher os campos.', () => {
        cy.visit('http://localhost:3000/modulos/cadastrar');

        cy.get('[data-test="btn-criar-modulo"]').should('exist').click();

        cy.get('[data-test="msg-erro-titulo-cadastrar-modulo"]').should('contain', 'Título é obrigatório.');
        cy.get('[data-test="msg-erro-descricao-cadastrar-modulo"]').should('contain', 'Descrição é obrigatória.');
        cy.get('[data-test="msg-erro-imagem-cadastrar-modulo"]').should('contain', 'Selecione uma imagem.');
        cy.get('[data-test="msg-erro-turma-cadastrar-modulo"]').should('contain', 'Você precisa selecionar uma turma.');
    });

    it('Deve retornar um erro ao tentar cadastrar um módulo sem preencher o título.', () => {
        cy.visit('http://localhost:3000/modulos/cadastrar');

        cy.get('[data-test="input-descricao"]').should('exist').type('Sombras dançam em labirintos etéreos...');
        cy.get('[data-test="card-criar-modulo"]').within(() => {
            cy.get('p').should('contain', 'Sombras dançam em labirintos etéreos...');
        });
        cy.get('[data-test="input-imagem"]').should('exist').selectFile('cypress/fixtures/random.png', {force: true});
        cy.get('[data-test="card-criar-modulo"]').within(() => {
            cy.get('img').should('have.attr', 'src').and('include', 'blob:');
        });
        cy.get('[data-test="select-turma-id"]').should('exist').click();
        cy.get('[data-test="select-item-1"]').should('exist').click();

        cy.get('[data-test="btn-criar-modulo"]').should('exist').click();
        cy.get('[data-test="msg-erro-titulo-cadastrar-modulo"]').should('contain', 'Título é obrigatório.');
    });

    it('Deve retornar um erro ao tentar cadastrar um módulo sem preencher a descrição.', () => {
        cy.visit('http://localhost:3000/modulos/cadastrar');

        cy.get('[data-test="input-titulo"]').should('exist').type('Fazendo o teste do cypress');
        cy.get('[data-test="card-criar-modulo"]').within(() => {
            cy.get('h3').should('contain', 'Fazendo o teste do cypress');
        });
        cy.get('[data-test="input-imagem"]').should('exist').selectFile('cypress/fixtures/random.png', {force: true});
        cy.get('[data-test="card-criar-modulo"]').within(() => {
            cy.get('img').should('have.attr', 'src').and('include', 'blob:');
        });
        cy.get('[data-test="select-turma-id"]').should('exist').click();
        cy.get('[data-test="select-item-1"]').should('exist').click();

        cy.get('[data-test="btn-criar-modulo"]').should('exist').click();
        cy.get('[data-test="msg-erro-descricao-cadastrar-modulo"]').should('contain', 'Descrição é obrigatória.');
    });

    it('Deve retornar um erro ao tentar cadastrar um módulo sem preencher a imagem.', () => {
        cy.visit('http://localhost:3000/modulos/cadastrar');

        cy.get('[data-test="input-titulo"]').should('exist').type('Fazendo o teste do cypress');
        cy.get('[data-test="card-criar-modulo"]').within(() => {
            cy.get('h3').should('contain', 'Fazendo o teste do cypress');
        });
        cy.get('[data-test="input-descricao"]').should('exist').type('Sombras dançam em labirintos etéreos...');
        cy.get('[data-test="card-criar-modulo"]').within(() => {
            cy.get('p').should('contain', 'Sombras dançam em labirintos etéreos...');
        });
        cy.get('[data-test="select-turma-id"]').should('exist').click();
        cy.get('[data-test="select-item-1"]').should('exist').click();

        cy.get('[data-test="btn-criar-modulo"]').should('exist').click();
        cy.get('[data-test="msg-erro-imagem-cadastrar-modulo"]').should('contain', 'Selecione uma imagem.');
    });

    it('Deve retornar um erro ao tentar cadastrar um módulo sem preencher a turma.', () => {
        cy.visit('http://localhost:3000/modulos/cadastrar');

        cy.get('[data-test="input-titulo"]').should('exist').type('Fazendo o teste do cypress');
        cy.get('[data-test="card-criar-modulo"]').within(() => {
            cy.get('h3').should('contain', 'Fazendo o teste do cypress');
        });
        cy.get('[data-test="input-descricao"]').should('exist').type('Sombras dançam em labirintos etéreos...');
        cy.get('[data-test="card-criar-modulo"]').within(() => {
            cy.get('p').should('contain', 'Sombras dançam em labirintos etéreos...');
        });
        cy.get('[data-test="input-imagem"]').should('exist').selectFile('cypress/fixtures/random.png', {force: true});
        cy.get('[data-test="card-criar-modulo"]').within(() => {
            cy.get('img').should('have.attr', 'src').and('include', 'blob:');
        });

        cy.get('[data-test="btn-criar-modulo"]').should('exist').click();
        cy.get('[data-test="msg-erro-turma-cadastrar-modulo"]').should('contain', 'Você precisa selecionar uma turma.');
    });

    //Fazer o erro de quando o card de mensagem de envio não aparecer
});