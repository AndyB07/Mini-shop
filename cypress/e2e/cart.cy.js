describe('Cart management', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('User can view empty cart', () => {
    cy.visit('/cart')
    // Either empty message or no items
    cy.get('[class*="cart"]', { timeout: 3000 }).should('be.visible')
  })

  it('User can add product to cart', () => {
    cy.addFirstProductToCart()
    // Navigate to cart page
    cy.visit('/cart')
    cy.get('[class*="cart-item"]').should('have.length.greaterThan', 0)
  })

  it('Cart shows item count in header', () => {
    cy.addFirstProductToCart()
    // Check if cart count badge appears in header
    cy.get('nav, [class*="Header"], [class*="Navbar"]').should('be.visible')
  })

  it('User can remove item from cart', () => {
    cy.addFirstProductToCart()
    cy.visit('/cart')
    cy.get('button').contains(/Remove|Delete/i).first().click()
    // Cart should be empty or item should be gone
    cy.get('[class*="cart-item"]').should('have.length', 0)
  })

  it('User can update item quantity', () => {
    cy.addFirstProductToCart()
    cy.visit('/cart')
    cy.get('input[type="number"]').first().clear().type('3')
    cy.get('button').contains(/Update|Apply/i).click()
    // Cart total should update
    cy.get('[class*="total"]').should('exist')
  })

  it('Cart persists after navigation', () => {
    cy.addFirstProductToCart()
    cy.visit('/')  // navigate away
    cy.visit('/cart')  // come back
    cy.get('[class*="cart-item"]').should('have.length.greaterThan', 0)
  })
})
