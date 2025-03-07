
let aulaNaoFinalizadaIndex = null;


describe('Testando a função de marcar aula como feita.', () => {

    beforeEach('Realizando login com um usuário valido.', () => {

        cy.visit('http://localhost:3000/login')

        cy.getByData('inputMatricula').type('123458')
        cy.getByData('inputSenha').type('senhatest')
        cy.getByData('form-submit').click()


        // Verificando se o usuário acessou a tela de modulos.
        cy.url().should('include', '/modulos')

    })

    it('Atravessando as aulas até achar uma que não esteja finalizada.', () => {
        cy.visit('http://localhost:3000/aula?modulo_id=2');
        cy.wait(2000);
        const maxAulas = 22;

        for (let index = 1; index <= maxAulas; index++) {
            const naoFinalizadaSelector = `[data-test="naoFinalizada-${index}"]`;

            cy.get('body').then(($body) => {
                if ($body.find(naoFinalizadaSelector).length > 0) {
                    aulaNaoFinalizadaIndex = index;
                    return false;
                }
            });

            if (aulaNaoFinalizadaIndex) {
                break;
            }
        }
    });

    it('Acessando a aula não finalzada e clicando em finalizar', () => {
        cy.visit('http://localhost:3000/aula?modulo_id=2');
        cy.wait(500);

        cy.get(`[data-test="modal-aula-${aulaNaoFinalizadaIndex}"] button`).click()
        cy.wait(700)
        cy.get('[data-test="aula-cabecalho"] .btn').click()
    });

    it('validando que a aula realmente foi marcada como concluída', () => {
        cy.visit('http://localhost:3000/aula?modulo_id=2');
        cy.wait(500);
        
        cy.getByData(`finalizada-${aulaNaoFinalizadaIndex}`).should('exist')
        cy.getByData(`finalizada-${aulaNaoFinalizadaIndex}`).should('be.visible')
    })
});

