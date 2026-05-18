describe('Authentication', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('User can register a new account', () => {
    cy.register('John Doe', 'john@test.com', 'password123')
    // Should be redirected to dashboard or shop
    cy.url().should('not.include', '/register')
    cy.url().should('not.include', '/login')
  })

  it('User can log in', () => {
    cy.visit('/login')
    cy.get('input[name="email"]').type('test@test.com')
    cy.get('input[name="password"]').type('password123')
    cy.get('button[type="submit"]').click()
    cy.url().should('not.include', '/login')
  })

  it('Shows error on wrong credentials', () => {
    cy.visit('/login')
    cy.get('input[name="email"]').type('wrong@email.com')
    cy.get('input[name="password"]').type('wrongpass')
    cy.get('button[type="submit"]').click()
    // React renders error message
    cy.get('[class*="error"], [class*="Error"]').should('be.visible')
  })

  it('Redirects unauthenticated user away from admin dashboard', () => {
    cy.visit('/admin')
    // Should redirect to login or show error
    cy.url().should.not.include('/admin')
  })

  it('User can navigate between login and register', () => {
    cy.visit('/login')
    cy.get('a').contains(/register|Sign up/i).click()
    cy.url().should('include', '/register')
    cy.get('a').contains(/login|Sign in/i).click()
    cy.url().should('include', '/login')
  })
})
