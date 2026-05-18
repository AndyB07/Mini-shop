describe('Product browsing', () => {
  beforeEach(() => {
    cy.visit('/shop')
  })

  it('User can see list of products', () => {
    // Wait for products to load
    cy.get('[class*="ProductCard"], [class*="product"]', { timeout: 5000 }).should('have.length.greaterThan', 0)
  })

  it('User can view product details', () => {
    cy.get('[class*="ProductCard"]').first().should('be.visible').click()
    // Should navigate to product detail page
    cy.url().should('include', '/shop/')
    cy.get('[class*="product"]', { timeout: 5000 }).should('be.visible')
  })

  it('User can add product to cart from shop page', () => {
    cy.get('[class*="ProductCard"]').first().find('button').contains(/Add/i).click()
    // Cart should show notification or update
    cy.get('[class*="cart"]').should('exist')
  })

  it('Shows loading state while fetching products', () => {
    cy.visit('/shop')
    // Loading spinner may appear briefly
    cy.get('[class*="Loading"], [class*="Spinner"]', { timeout: 1000 }).then(($el) => {
      if ($el.length) {
        cy.get('[class*="Loading"], [class*="Spinner"]').should('exist')
      }
    })
    // Products should eventually appear
    cy.get('[class*="ProductCard"]', { timeout: 5000 }).should('have.length.greaterThan', 0)
  })

  it('Product cards display required information', () => {
    cy.get('[class*="ProductCard"]').first().within(() => {
      // Check for product name, price, and add button
      cy.get('[class*="price"], [class*="title"]').should('have.length.greaterThan', 0)
      cy.get('button').should('exist')
    })
  })
})
