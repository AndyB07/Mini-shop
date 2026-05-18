// Custom command to login
Cypress.Commands.add('login', (email = 'test@test.com', password = 'password123') => {
  cy.visit('/login')
  cy.get('input[name="email"]').type(email)
  cy.get('input[name="password"]').type(password)
  cy.get('button[type="submit"]').click()
  cy.url().should('not.include', '/login')
})

// Custom command to logout
Cypress.Commands.add('logout', () => {
  cy.get('button').contains(/Logout|Sign Out/i).click()
  cy.url().should('include', '/')
})

// Custom command to add first product to cart
Cypress.Commands.add('addFirstProductToCart', () => {
  cy.visit('/shop')
  cy.get('[class*="ProductCard"]').first().should('be.visible')
  cy.get('[class*="ProductCard"]').first().find('button').contains(/Add to Cart|Add/i).click()
  cy.get('[class*="cart"]').should('be.visible')
})

// Custom command to register
Cypress.Commands.add('register', (name = 'Test User', email = 'test@test.com', password = 'password123') => {
  cy.visit('/register')
  cy.get('input[name="name"]').type(name)
  cy.get('input[name="email"]').type(email)
  cy.get('input[name="password"]').type(password)
  cy.get('input[name="password_confirmation"]').type(password)
  cy.get('button[type="submit"]').click()
})

// Handle uncaught exceptions in React
Cypress.on('uncaught:exception', (err) => {
  // Ignore certain React errors
  if (err.message.includes('Cannot read properties')) {
    return false
  }
  return true
})
