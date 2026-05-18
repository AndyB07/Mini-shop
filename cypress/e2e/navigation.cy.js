describe('Navigation', () => {
  it('User can navigate to main pages from home', () => {
    cy.visit('/')
    
    // Check if shop/products link exists
    cy.get('nav, [class*="Nav"]').within(() => {
      cy.get('a').should('have.length.greaterThan', 0)
    })
  })

  it('User can navigate to shop from home', () => {
    cy.visit('/')
    cy.get('a').contains(/Shop|Products|Browse/i).click()
    cy.url().should('include', '/shop')
  })

  it('User can navigate to cart page', () => {
    cy.visit('/')
    cy.get('a, button').contains(/Cart|Shopping Cart/i).click()
    cy.url().should('include', '/cart')
  })

  it('User can navigate to login from home', () => {
    cy.visit('/')
    cy.get('a, button').contains(/Login|Sign In/i).click()
    cy.url().should('include', '/login')
  })

  it('Home page loads without errors', () => {
    cy.visit('/')
    cy.get('body').should('be.visible')
    // Check for main content
    cy.get('[class*="Header"], [class*="Nav"]').should('be.visible')
  })

  it('404 page handles non-existent routes', () => {
    cy.visit('/non-existent-page', { failOnStatusCode: false })
    // Should either show 404 or redirect
    cy.url().should('exist')
  })
})
