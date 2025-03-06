describe('Testando a atualização de aula.', () => {

    beforeEach('Realizando login com um usuário valido.', () => {

        cy.visit('http://localhost:3000/login')

        cy.getByData('inputMatricula').type('123456')
        cy.getByData('inputSenha').type('senhatest')
        cy.getByData('form-submit').click()


        // Verificando se o usuário acessou a tela de modulos.
        cy.url().should('include', '/modulos')

    })

    it('Acessando o módulo e atualizando a aula 25 duas vezes. caminho feliz.', () => {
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
        cy.getByData("atualizar-aula-25").click()

        cy.getByData("inputTitulo").should("exist")
        cy.getByData("inputDescricao").should("exist")
        cy.getByData("inputUrl").should("exist")
        cy.getByData("buttonAtzAula").should("exist")

        // atualiza um módulo
        cy.getByData("inputTitulo").clear().type("Aula atualizada")
        cy.getByData("inputDescricao").clear().type("descrição da aula atualizada")
        cy.getByData("inputUrl").clear().type("https://www.youtube.com/watch?v=ralJmHG-DII")

        cy.getByData("buttonAtzAula").click()

        // valida se o título da aula foi atualizado na tela
        cy.getByData("titulo-aula-25").should('exist').and('have.text', 'Aula atualizada')

        //valida se a requisição foi bem sucedida
        cy.wait('@patchRequest').then((interception) => {
            expect(interception.response.statusCode).to.eq(200);

            expect(interception.response.body).to.have.property('error', false);
        });

        //atualiza o módulo novamente com o titulo original
        cy.getByData("atualizar-aula-25").click()

        cy.getByData("inputTitulo").clear().type("Introdução à Álgebra: Conceitos Básicos")
        cy.getByData("inputDescricao").clear().type("Nesta aula, abordaremos os conceitos iniciais fundamentais da álgebra, uma das áreas mais importantes da matemática. A álgebra lida com símbolos e as regras para manipulação desses símbolos, permitindo resolver uma ampla gama de problemas matemáticos.")
        cy.getByData("inputUrl").clear().type("https://www.youtube.com/watch?v=ralJmHG-DII")

        cy.getByData("buttonAtzAula").click()

        //valida se a requisição foi bem sucedida
        cy.wait('@patchRequest').then((interception) => {
            expect(interception.response.statusCode).to.eq(200);

            expect(interception.response.body).to.have.property('error', false);
        });

        // valida se o título da aula foi atualizado na tela
        cy.getByData("titulo-aula-25").should('exist').and('have.text', 'Introdução à Álgebra: Conceitos Básicos')
    })

})

describe('Testando a atualização de aula. (CAMINHO TRISTE)', () => {

    beforeEach('Realizando login com um usuário valido.', () => {

        cy.visit('http://localhost:3000/login')

        cy.getByData('inputMatricula').type('123456')
        cy.getByData('inputSenha').type('senhatest')
        cy.getByData('form-submit').click()


        // Verificando se o usuário acessou a tela de modulos.
        cy.url().should('include', '/modulos')

    })

    it('tentando atualizar uma aula sem passar os paramentros.', () => {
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
        cy.getByData("atualizar-aula-25").click()

        cy.getByData("inputTitulo").should("exist")
        cy.getByData("inputDescricao").should("exist")
        cy.getByData("inputUrl").should("exist")
        cy.getByData("buttonAtzAula").should("exist")

        // deixa os imputs vazios
        cy.getByData("inputTitulo").clear()
        cy.getByData("inputDescricao").clear()
        cy.getByData("inputUrl").clear()

        cy.getByData("buttonAtzAula").click()

        // valida se as mensagens de erro aparecem na tela
        cy.getByData("errorTitulo").should('exist').and('have.text', 'Título é obrigatório.')
        cy.getByData("errorDescricao").should('exist').and('have.text', 'A Descrição é obrigatória.')
        cy.getByData("errorUrl").should('exist').and('have.text', 'O vídeo é obrigatório.')

    })

})

