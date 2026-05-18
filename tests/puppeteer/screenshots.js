const puppeteer = require('puppeteer')
const fs = require('fs')
const path = require('path')

const screenshotsDir = path.join(__dirname, 'screenshots')

// Create screenshots directory if it doesn't exist
if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir, { recursive: true })
}

const pages = [
  { name: 'home',               url: '/' },
  { name: 'shop',               url: '/shop' },
  { name: 'cart',               url: '/cart' },
  { name: 'login',              url: '/login' },
  { name: 'register',           url: '/register' },
]

;(async () => {
  const browser = await puppeteer.launch({ headless: 'new' })
  
  try {
    const page = await browser.newPage()
    await page.setViewport({ width: 1280, height: 800 })

    console.log('🎬 Taking desktop screenshots...\n')
    for (const p of pages) {
      try {
        await page.goto(`http://localhost:3000${p.url}`, {
          waitUntil: 'networkidle0',
          timeout: 10000
        })
        await page.screenshot({
          path: path.join(screenshotsDir, `${p.name}-desktop.png`),
          fullPage: true
        })
        console.log(`✅ ${p.name}-desktop.png`)
      } catch (err) {
        console.error(`❌ ${p.name}: ${err.message}`)
      }
    }

    // Mobile viewport screenshots
    console.log('\n📱 Taking mobile screenshots...\n')
    await page.setViewport({ width: 375, height: 812 })
    for (const p of pages.slice(0, 3)) {  // Just home, shop, cart for mobile
      try {
        await page.goto(`http://localhost:3000${p.url}`, {
          waitUntil: 'networkidle0',
          timeout: 10000
        })
        await page.screenshot({
          path: path.join(screenshotsDir, `${p.name}-mobile.png`),
          fullPage: true
        })
        console.log(`✅ ${p.name}-mobile.png`)
      } catch (err) {
        console.error(`❌ ${p.name}-mobile: ${err.message}`)
      }
    }

    console.log('\n✅ All screenshots saved to tests/puppeteer/screenshots/')
  } catch (err) {
    console.error('Error:', err)
  } finally {
    await browser.close()
  }
})()
