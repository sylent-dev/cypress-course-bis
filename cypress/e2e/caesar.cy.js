/// <reference types="cypress" />

context('Caesar', () => {
    beforeEach(() => {
        cy.visit('../../pages/app/caesar.html')
    })

    it('completes caesar form with Hello World! key: 3', () => {
        cy.dataCy('cypher-key').clear().type(3);
        cy.dataCy('cypher-msg').type('Hello World!');
        cy.dataCy('cypher-btn').click();
        cy.dataCy('cypher-result').contains('Khoor Zruog!');
    })
})