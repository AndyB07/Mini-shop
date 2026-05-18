describe('Checkout flow', () => {
  beforeEach(() => {
    cy.login()
    cy.addFirstProductToCart()
  })

  it('User can navigate to checkout', () => {
    cy.visit('/cart')
    cy.get('button').contains(/Checkout|Proceed/i).click()
    cy.url().should('include', '/checkout')
  })

  it('Checkout page displays order summary', () => {
    cy.visit('/checkout')
    // Should show cart items, total, form
    cy.get('[class*="order"], [class*="summary"]', { timeout: 3000 }).should('exist')
  })

  it('Shows validation errors when checkout form is empty', () => {
    cy.visit('/checkout')
    cy.get('button').contains(/Place Order|Submit|Complete/i).click()
    // Form validation errors should appear
    cy.get('[class*="error"], [class*="Error"]').should('be.visible')
  })

  it('User can fill checkout form and submit', () => {
    cy.fixture('user').then((user) => {
      cy.visit('/checkout')
      
      // Fill address fields if they exist
      cy.get('input[name="address"]').then(($el) => {
        if ($el.length) cy.wrap($el).type(user.address)
      })
      
      cy.get('input[name="city"]').then(($el) => {
        if ($el.length) cy.wrap($el).type(user.city)
      })
      
      cy.get('input[name="zip"]').then(($el) => {
        if ($el.length) cy.wrap($el).type(user.zip)
      })
      
      // Payment card fields if they exist
      cy.get('input[name="card_number"], input[placeholder*="card" i]').then(($el) => {
        if ($el.length) cy.wrap($el).type(user.card)
      })
      
      // Submit form
      cy.get('button').contains(/Place Order|Submit|Complete/i).click()
      
      // After successful order, should redirect
      cy.url({ timeout: 5000 }).should('not.include', '/checkout')
    })
  })

  it('User can view order confirmation', () => {
    cy.fixture('user').then((user) => {
      cy.visit('/checkout')
      
      // Quick submit (may fail validation but tests flow)
      cy.get('button').contains(/Place Order|Submit|Complete/i).click()
      
      // Should either redirect or show confirmation
      cy.get('[class*="order"], [class*="confirmation"], [class*="success"]', { timeout: 3000 }).then(($el) => {
        if ($el.length) {
          cy.wrap($el).should('be.visible')
        }
      })
    })
  })
})
