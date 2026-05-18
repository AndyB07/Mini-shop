# 🚀 Quick Start - Testing

## 1️⃣ Install Dependencies (One Time)

```bash
cd client
npm install
```

This installs: **Cypress**, **TestCafe**, **Puppeteer**

---

## 2️⃣ Start Dev Servers

**Open 2 terminals:**

### Terminal 1 - Backend
```bash
# From project root
npm start
# Runs on http://localhost:5000
```

### Terminal 2 - Frontend  
```bash
# From project root
cd client
npm start
# Runs on http://localhost:3000
```

**Wait for both to say "ready" before running tests!**

---

## 3️⃣ Run Tests

```bash
cd client

# 🎯 RECOMMENDED: Interactive Cypress (best for development)
npm run test:cypress:ui
# Opens browser GUI - click tests to run them

# ⚡ Quick Tests (all in headless mode)
npm run test:all

# 🌐 Individual Test Tools:
npm run test:cypress      # Cypress headless
npm run test:testcafe     # TestCafe tests
npm run test:puppeteer    # Screenshots
npm run test:audit        # Accessibility check
```

---

## 📊 What Each Tool Does

| Tool | Command | Best For | Time |
|------|---------|----------|------|
| **Cypress** | `npm run test:cypress:ui` | Interactive development | ⚡ 30s |
| **Cypress** | `npm run test:cypress` | CI/CD headless | ⚡ 30s |
| **TestCafe** | `npm run test:testcafe` | Quick browser checks | ⚡ 20s |
| **Puppeteer** | `npm run test:puppeteer` | Screenshots | ⚡ 15s |
| **Audit** | `npm run test:audit` | Accessibility | ⚡ 10s |

---

## 🎯 Your Tests Cover

✅ User login & registration  
✅ Product browsing  
✅ Add to cart  
✅ Cart management  
✅ Checkout process  
✅ Navigation & routing  
✅ Error handling  
✅ Loading states  
✅ Accessibility  
✅ Mobile responsiveness  

**Total: 24+ test cases**

---

## 🆘 Troubleshooting

### ❌ "Cannot find element"
→ Update CSS selectors in test files to match your classes

### ❌ "Port 3000 already in use"
```bash
# Kill the process
taskkill /PID <PID> /F
# Or restart your computer
```

### ❌ "Tests timeout or hang"
→ Make sure BOTH servers are running (backend + frontend)

### ❌ "Puppeteer fails"
```bash
npm install puppeteer@latest --save-dev
```

---

## 📁 File Locations

```
Your Project/
├── cypress/              ← Cypress tests
│   ├── e2e/             ← Test files (*.cy.js)
│   ├── support/         ← Helper commands
│   └── fixtures/        ← Test data (user.json)
├── tests/               ← Other tools
│   ├── puppeteer/       ← Screenshots & audits
│   └── testcafe/        ← Quick tests
├── cypress.config.js    ← Cypress settings
└── TESTING.md           ← Full documentation
```

---

## 📝 Customize Tests

### Update Test Credentials
Edit: `cypress/fixtures/user.json`
```json
{
  "email": "your-test-email@test.com",
  "password": "your-test-password"
}
```

### Add New Tests
1. Create file: `cypress/e2e/my-feature.cy.js`
2. Copy pattern from existing tests
3. Update selectors for your elements
4. Run: `npm run test:cypress:ui`

---

## 🎨 UI Feedback Widget

Added to your app - collects user feedback on every page.

**Location**: Bottom right corner (fixed position)  
**Functionality**: Rate difficulty, add comments  
**Data**: Logged to console (ready for backend integration)

To disable: Remove `<FeedbackWidget />` from `client/src/App.js`

---

## 📚 More Info

- Full guide: [TESTING.md](../TESTING.md)
- Setup summary: [TESTING_SETUP_SUMMARY.md](../TESTING_SETUP_SUMMARY.md)
- Cypress docs: https://docs.cypress.io/
- TestCafe docs: https://testcafe.io/

---

## ✨ Pro Tips

1. **Run tests in parallel**:
   - Don't run Cypress and TestCafe at the same time
   - Same browser conflicts = test failures

2. **Keep dev servers running**:
   - Don't close terminal 1 or 2 while testing
   - Tests need both servers available

3. **Check test output**:
   - Red errors = fix your code
   - Yellow warnings = usually OK to ignore

4. **Use Cypress UI for debugging**:
   - Pause tests with `cy.pause()`
   - Hover over commands to see what happened
   - Use Inspector to find elements

---

**Happy Testing! 🎉**
