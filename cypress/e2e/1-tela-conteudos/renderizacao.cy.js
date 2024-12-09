describe('Testando os caminhos felizes.', () => {
    it('Testando a renderização da tela', () => {
        cy.visit('http://localhost:3000/aula?modulo_id=2')

        cy.getByData('button-abrirModal').should('not.be.visible')
        cy.getByData('aula-videoPlayer').should('exist')
        cy.getByData('aula-titulo').should('exist').and('have.text', 'Introdução à Álgebra: Conceitos Básicos')
        cy.getByData('aula-descricao').should('exist')
        cy.getByData('aula-conteudo-0').should('exist')
        cy.get('[data-test="aula-cabecalho"] button').should('exist')
        cy.getByData('aula-gabarito-1').should('exist')
        cy.getByData('aula-gabarito-2').should('exist')
        cy.getByData('modal-titulo').should('exist')
        cy.get('[data-test="modal-cabecalho"] button').should('be.visible')
        cy.getByData('modal-aula-0').should('exist')
        cy.getByData('modal-aula-1').should('exist')
    })

    it('Testando a reprodução do vídeo', () => {
        cy.visit('http://localhost:3000/aula?modulo_id=2')
        cy.wait(2000);

        cy.get('[data-test="aula-videoPlayer"] iframe').should('exist')
        cy.get('[data-test="aula-videoPlayer"] iframe').should('be.visible')

        cy.get('[data-test="aula-videoPlayer"] iframe')
            .should('have.attr', 'src')
            .and('include', 'youtube.com')
    })


    it('Testar redirecionamento do PDF após clicar no botão', () => {

        cy.visit('http://localhost:3000/aula?modulo_id=2')

        cy.getByData('aula-conteudo-0').click()
        cy.getByData('aula-gabarito-1').click()
        cy.getByData('aula-gabarito-2').click()
    });

    it('Testando o modal, abrindo e fechando', () => {

        cy.visit('http://localhost:3000/aula?modulo_id=2')
        cy.get('[data-test="modal-cabecalho"] > button').click()
        cy.getByData('button-abrirModal').should('be.visible')
        cy.get('[data-test="modal-cabecalho"] button').should('not.be.visible')

        cy.getByData('button-abrirModal').click()
        cy.getByData('button-abrirModal').should('not.be.visible')
        cy.get('[data-test="modal-cabecalho"] button').should('be.visible')
    });

    it('Testando a troca de aula, selecionando outra aula para assistir', () => {
        cy.visit('http://localhost:3000/aula?modulo_id=2')

        cy.get('[data-test="modal-aula-1"] button').click()

        cy.getByData('button-abrirModal').should('not.be.visible')
        cy.getByData('aula-videoPlayer').should('exist')
        cy.getByData('aula-titulo').should('exist').and('have.text', 'Equações de 1º Grau: Resolução e Aplicações')
        cy.getByData('aula-descricao').should('exist')
        cy.getByData('aula-conteudo-0').should('exist')
        cy.get('[data-test="aula-cabecalho"] button').should('exist')
        cy.getByData('aula-gabarito-1').should('exist')
        cy.getByData('aula-gabarito-2').should('exist')
        cy.getByData('modal-titulo').should('exist')
        cy.get('[data-test="modal-cabecalho"] button').should('be.visible')
        cy.getByData('modal-aula-0').should('exist')
        cy.getByData('modal-aula-1').should('exist')
    })
})
