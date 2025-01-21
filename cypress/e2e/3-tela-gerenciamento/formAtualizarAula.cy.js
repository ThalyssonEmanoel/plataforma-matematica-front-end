describe('Testando a atualização de um módulo.', () => {

    it('Acessando o módulo e o atualizando. caminho feliz.', () => {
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
            console.log(interception.response.body)

            expect(interception.response.body).to.have.property('error', false);
        });

        //atualiza o módulo novamente com o titulo original
        cy.getByData("atualizar-aula-25").click()

        cy.getByData("inputTitulo").clear().type("Introdução à Álgebra: Conceitos Básicos")
        cy.getByData("inputDescricao").clear().type("Nesta aula, abordaremos os conceitos iniciais fundamentais da álgebra, uma das áreas mais importantes da matemática. A álgebra lida com símbolos e as regras para manipulação desses símbolos, permitindo resolver uma ampla gama de problemas matemáticos. Começaremos com os conceitos de variáveis, constantes e expressões algébricas. Além disso, explicaremos como essas ferramentas podem ser utilizadas para resolver equações e entender as relações entre diferentes valores. A compreensão desses conceitos é essencial para avançar em outras disciplinas matemáticas, como geometria, cálculo e aritmética, e também serve de base para o aprendizado em física, economia e outras áreas científicas.")
        cy.getByData("inputUrl").clear().type("https://www.youtube.com/watch?v=ralJmHG-DII")

        cy.getByData("buttonAtzAula").click()

        //valida se a requisição foi bem sucedida
        cy.wait('@patchRequest').then((interception) => {
            expect(interception.response.statusCode).to.eq(200);
            console.log(interception.response.body)

            expect(interception.response.body).to.have.property('error', false);
        });

        // valida se o título da aula foi atualizado na tela
        cy.getByData("titulo-aula-25").should('exist').and('have.text', 'Introdução à Álgebra: Conceitos Básicos')
    })

})
