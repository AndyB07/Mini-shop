# Testing Guide - Mini Shop E-commerce

This guide covers automated testing for your React e-commerce application using Cypress, TestCafe, and Puppeteer.

---

## 📋 Quick Start

### 1. Install Testing Dependencies

```bash
cd client
npm install cypress puppeteer testcafe --save-dev
```

### 2. Start Your Dev Servers

**Terminal 1 - Backend (from root):**
```bash
npm start  # or node server/index.js
# Runs on http://localhost:5000
```

**Terminal 2 - Frontend (from client/):**
```bash
npm start
# Runs on http://localhost:3000
```

### 3. Run Tests

```bash
cd client

# Cypress E2E testing (interactive UI)
npm run test:cypress:ui

# Cypress E2E testing (headless)
npm run test:cypress

# TestCafe quick tests
npm run test:testcafe

# Puppeteer screenshots
npm run test:puppeteer

# Accessibility audit
npm run test:audit

# Run all tests
npm run test:all
```

---

## 🌲 Cypress — E2E Testing (Primary Tool)

### What It Does
Cypress runs end-to-end tests in real browsers, testing your React app's flows:
- User authentication (login, register)
- Product browsing and search
- Shopping cart management
- Checkout process
- Navigation

### Features
- ⚡ Fast test execution
- 🎥 Video recordings on failure
- 📸 Screenshots on failure
- ⏱️ Auto-waits for elements
- 🐛 Time-travel debugging

### Running Cypress

**Interactive Mode (Recommended for development):**
```bash
npm run test:cypress:ui
# Opens Cypress GUI where you can click tests to run them one by one
```

**Headless Mode (CI/CD):**
```bash
npm run test:cypress
# Runs all tests in background and outputs results
```

### Test Files Location
```
cypress/
├── e2e/
│   ├── auth.cy.js          ← Authentication tests
│   ├── products.cy.js      ← Product browsing tests
│   ├── cart.cy.js          ← Cart management tests
│   ├── checkout.cy.js      ← Checkout flow tests
│   └── navigation.cy.js    ← Navigation tests
├── fixtures/
│   └── user.json           ← Test data (email, passwords, etc)
└── support/
    └── e2e.js              ← Reusable commands and helpers
```

### Test Scenarios Covered

| Test File | What It Tests |
|-----------|---------------|
| **auth.cy.js** | User registration, login, logout, error handling |
| **products.cy.js** | Product list loading, viewing details, loading states |
| **cart.cy.js** | Add to cart, quantity changes, item removal, persistence |
| **checkout.cy.js** | Complete checkout flow, form validation, order confirmation |
| **navigation.cy.js** | Page navigation, route transitions, 404 handling |

### Example: Writing a Cypress Test

```javascript
// cypress/e2e/example.cy.js
describe('My Feature', () => {
  beforeEach(() => {
    cy.visit('/shop')  // Navigate to page
  })

  it('User can add product to cart', () => {
    cy.get('[class*="ProductCard"]')  // Find element
      .first()
      .find('button')
      .click()  // Click it
    
    cy.get('[class*="cart"]')  // Verify result
      .should('be.visible')
  })
})
```

### Reusable Commands

```javascript
// Use custom commands from cypress/support/e2e.js

// Login
cy.login('test@test.com', 'password123')

// Register
cy.register('John Doe', 'john@test.com', 'password123')

// Add product to cart
cy.addFirstProductToCart()

// Logout
cy.logout()
```

### Test Data

Edit [cypress/fixtures/user.json](cypress/fixtures/user.json) to update test credentials:
```json
{
  "email": "test@test.com",
  "password": "password123",
  "card": "4242424242424242",
  "expiry": "12/26",
  "cvv": "123"
}
```

### Debugging Failed Tests

1. **Interactive Mode**: Run `npm run test:cypress:ui` and pause tests with `cy.pause()`
2. **View Screenshots**: Check `cypress/screenshots/` for failure screenshots
3. **Check Videos**: Check `cypress/videos/` for test recordings (if enabled)
4. **Console Logs**: Use `cy.log('message')` in tests

---

## 🎭 TestCafe — Quick Cross-Browser Testing

### What It Does
TestCafe provides fast, simple E2E testing without plugins—good for quick validation across browsers.

### Features
- ✅ No Selenium or WebDriver needed
- 🌐 Chrome, Firefox, Safari support
- 🚀 Faster setup than Cypress
- 🎯 Simple syntax

### Running TestCafe

```bash
# Chrome
npm run test:testcafe

# Specific browser
testcafe firefox ../tests/testcafe/

# Multiple browsers
testcafe chrome,firefox ../tests/testcafe/
```

### Test Files Location
```
tests/testcafe/
├── auth.test.js        ← Login/register tests
├── products.test.js    ← Product browsing tests
└── cart.test.js        ← Cart management tests
```

### Example TestCafe Test

```javascript
import { Selector } from 'testcafe'

fixture('My Feature').page('http://localhost:3000')

test('User can add to cart', async t => {
  await t
    .click(Selector('[class*="ProductCard"]').nth(0))
    .click(Selector('button').withText(/Add/i))
    .expect(Selector('[class*="cart"]').exists).ok()
})
```

---

## 🤖 Puppeteer — Screenshots & Accessibility Audits

### What It Does
Puppeteer automates Chrome/Chromium to:
- 📸 Capture screenshots of all pages
- ♿ Run accessibility audits
- 📊 Measure performance
- 🐛 Check for console errors

### Running Puppeteer

**Screenshots (all pages in desktop & mobile):**
```bash
npm run test:puppeteer
# Creates: tests/puppeteer/screenshots/*.png
```

**Accessibility Audit:**
```bash
npm run test:audit
# Checks: alt text, heading hierarchy, performance, console errors
```

### Test Files Location
```
tests/puppeteer/
├── screenshots.js      ← Capture desktop & mobile screenshots
└── accessibility.js    ← Audit alt text, labels, performance
```

### Accessibility Checks Performed

- ✅ **Alt Text**: All images have descriptive `alt` attributes
- ✅ **Form Labels**: All buttons have text or `aria-label`
- ✅ **Heading Hierarchy**: Proper H1→H2→H3 structure
- ✅ **Performance**: Page load times
- ✅ **Console Errors**: React/JavaScript errors

### Screenshots Generated

```
tests/puppeteer/screenshots/
├── home-desktop.png
├── shop-desktop.png
├── cart-desktop.png
├── checkout-desktop.png
├── home-mobile.png
└── shop-mobile.png
```

---

## 🔄 Recommended Testing Workflow

### During Development
```bash
# Watch mode with hot reload
npm run test:cypress:ui
# Keep open while coding, run specific tests as you change code
```

### Before Committing
```bash
# Run all tests quickly
npm run test:all
```

### Before Deployment
```bash
# Full audit
npm run test:cypress
npm run test:puppeteer
npm run test:audit
```

### Setup Continuous Integration (GitHub Actions Example)

Create `.github/workflows/test.yml`:
```yaml
name: Tests
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      
      - name: Install dependencies
        run: cd client && npm install
      
      - name: Start backend
        run: npm start &
        working-directory: .
      
      - name: Start frontend
        run: npm start &
        working-directory: ./client
      
      - name: Wait for services
        run: sleep 5
      
      - name: Run Cypress tests
        run: npm run test:cypress
        working-directory: ./client
      
      - name: Run Puppeteer audit
        run: npm run test:audit
        working-directory: ./client
```

---

## 📊 Testing Coverage

### Current Test Coverage

| Feature | Tests | Status |
|---------|-------|--------|
| User Registration | 1 | ✅ |
| User Login | 2 | ✅ |
| Error Handling | 1 | ✅ |
| Protected Routes | 1 | ✅ |
| Product List | 3 | ✅ |
| Product Details | 1 | ✅ |
| Add to Cart | 2 | ✅ |
| Cart Management | 4 | ✅ |
| Checkout Flow | 3 | ✅ |
| Navigation | 6 | ✅ |
| **Total** | **24** | **✅** |

### Areas to Add Tests Later
- [ ] Admin dashboard operations
- [ ] Product filtering & sorting
- [ ] Order history viewing
- [ ] Payment processing (with test cards)
- [ ] Coupon/discount codes
- [ ] Search functionality

---

## 🔧 Troubleshooting

### Tests Fail Because "Cannot Find Element"

**Problem**: Cypress can't find elements with `class*="ProductCard"`

**Solution**: Update selectors in test files to match your actual CSS class names:
```javascript
// Before
cy.get('[class*="ProductCard"]')

// After (use the exact class from your component)
cy.get('.ProductCard')
cy.get('[class*="product-card"]')
```

### Port 3000 Already in Use

**Solution**:
```bash
# Find process on port 3000
netstat -ano | findstr :3000

# Kill process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

### Puppeteer Times Out

**Problem**: Screenshots fail with timeout error

**Solution**: Ensure your dev server is running:
```bash
npm start
# in both client/ and root directories
```

### TestCafe Can't Find Browser

**Problem**: `ERR! chromedriver version mismatch`

**Solution**:
```bash
npm install testcafe@latest --save-dev
npm install chromedriver@latest --save-dev
```

---

## 💡 Best Practices

### ✅ Do's
- ✅ Use `cy.login()` command instead of manually filling forms
- ✅ Wait for elements: `cy.get().should('be.visible')`
- ✅ Use data attributes for stable selectors: `cy.get('[data-testid="add-cart"]')`
- ✅ Keep tests focused on one scenario each
- ✅ Update fixtures when credentials change

### ❌ Don'ts
- ❌ Don't use hardcoded delays: `cy.wait(1000)` → Use `cy.get().should()`
- ❌ Don't test implementation details (CSS colors, exact HTML structure)
- ❌ Don't skip failed tests; fix them immediately
- ❌ Don't run tests on production URLs
- ❌ Don't commit test videos/screenshots to Git

---

## 📚 Documentation Links

- [Cypress Docs](https://docs.cypress.io/)
- [TestCafe Docs](https://testcafe.io/documentation/)
- [Puppeteer Docs](https://pptr.dev/)
- [Accessibility Guidelines (WCAG)](https://www.w3.org/WAI/WCAG21/quickref/)

---

## 🎯 Next Steps

1. **Run tests locally** to ensure your environment is set up:
   ```bash
   npm run test:cypress:ui
   ```

2. **Update selectors** if tests fail (match your CSS classes)

3. **Add test data** in [cypress/fixtures/user.json](cypress/fixtures/user.json)

4. **Write custom tests** for features specific to your app

5. **Set up CI/CD** to run tests automatically on every push

---

## ❓ Questions?

- Check test output for specific error messages
- Look at existing test files as examples
- Review Cypress Inspector (purple button in UI mode)
- Check console for React warnings/errors
