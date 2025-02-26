describe('Testando os caminhos não felizes.', () => {
    it('Acessando um modulo que não contém aulas.', () => {
        cy.visit('http://localhost:3000/aula?modulo_id=6')
        
        cy.getByData('infoModal').should('be.visible')
        cy.getByData('infoModal-paragrafo').should('exist').and('have.text', 'Ainda não há aulas postadas neste módulo. Por favor, volte mais tarde ou explore outros módulos disponíveis.')

        cy.wait(1200)
        cy.get('[data-test="infoModal-button"]').click()
        cy.url().should('include', '/modulos')
    })
})