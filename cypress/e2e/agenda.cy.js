describe('Agenda de Contatos - EBAC', () => {

  beforeEach(() => {
    cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
  })

  it('Deve incluir um novo contato', () => {
    cy.get('input[placeholder="Nome"]').type('Gabriel Amaral')
    cy.get('input[placeholder="Telefone"]').type('11999999999')
    cy.get('input[placeholder="E-mail"]').type('gabriel@email.com')
    
    cy.contains('Adicionar').click()

    cy.contains('Gabriel Amaral').should('be.visible')
    cy.contains('11999999999').should('be.visible')
    cy.contains('gabriel@email.com').should('be.visible')
  })

  it('Deve alterar um contato existente', () => {
    cy.contains('Editar').first().click()

    cy.get('input[placeholder="Nome"]')
      .clear()
      .type('Gabriel Alterado')

    cy.contains('Salvar').click()

    cy.contains('Gabriel Alterado').should('be.visible')
  })

  it('Deve excluir um contato', () => {
  const nome = `Contato Excluir ${Date.now()}`

  // Cria o contato
  cy.get('input[placeholder="Nome"]').type(nome)
  cy.get('input[placeholder="Telefone"]').type('11988887777')
  cy.get('input[placeholder="E-mail"]').type('excluir@email.com')
  cy.contains('Adicionar').click()

  // Garante que o contato foi criado
  cy.contains(nome).should('be.visible')

  // Intercepta o confirm
  cy.on('window:confirm', () => true)

  // 🔑 Encontra o bloco do contato e clica no botão DELETE
  cy.contains(nome)
    .closest('.contato')
    .find('button.delete')
    .click()

  // Valida que o contato foi removido
  cy.contains(nome).should('not.exist')
})



})