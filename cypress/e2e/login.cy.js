describe('login ui', () => {

  beforeEach(() => {
    cy.visit('https://ticketazo.com.ar/')
    cy.get('button[type="button"]').contains('Login').click({ force: true })
  })

  it('Al ingresar a la pagina se muestra el titulo correctamente', () => {
    cy.contains('h1', 'Ticketazo')
  })

  it('Al darle click al registro debo ir a la pagina de registro', () => {
   cy.get('[data-cy="btn-register-user"]').click({ force: true })
  })
  
})
