const puppeteer = require('puppeteer')

;(async () => {
  const browser = await puppeteer.launch({ headless: 'new' })
  
  try {
    const page = await browser.newPage()
    await page.setViewport({ width: 1280, height: 800 })

    const urls = [
      'http://localhost:3000/',
      'http://localhost:3000/shop',
      'http://localhost:3000/cart',
    ]

    console.log('🔍 Running accessibility audit...\n')

    for (const url of urls) {
      console.log(`Checking: ${url}`)
      
      try {
        await page.goto(url, { waitUntil: 'networkidle0', timeout: 10000 })

        // 1. Check images missing alt text
        const imagesWithoutAlt = await page.$$eval('img', imgs =>
          imgs.filter(img => !img.alt || img.alt.trim() === '')
             .map(img => ({ src: img.src.substring(0, 50), alt: img.alt }))
        )
        
        if (imagesWithoutAlt.length) {
          console.warn(`  ⚠️  ${imagesWithoutAlt.length} images missing alt text`)
          imagesWithoutAlt.forEach(img => console.warn(`     - ${img.src}...`))
        } else {
          console.log('  ✅ All images have alt text')
        }

        // 2. Check buttons missing accessible labels
        const buttonsWithoutLabel = await page.$$eval('button', btns =>
          btns.filter(b => 
            !b.innerText.trim() && 
            !b.getAttribute('aria-label') &&
            !b.getAttribute('title')
          ).length
        )
        if (buttonsWithoutLabel > 0) {
          console.warn(`  ⚠️  ${buttonsWithoutLabel} buttons without accessible labels`)
        } else {
          console.log('  ✅ All buttons have accessible labels')
        }

        // 3. Check page load performance
        const timing = await page.evaluate(() => {
          const t = window.performance.timing
          return {
            loadTime: t.loadEventEnd - t.navigationStart,
            domReady: t.domContentLoadedEventEnd - t.navigationStart
          }
        })
        console.log(`  ⏱️  Load time: ${timing.loadTime}ms, DOM ready: ${timing.domReady}ms`)

        // 4. Check for console errors
        const consoleErrors = []
        page.on('console', msg => {
          if (msg.type() === 'error') {
            consoleErrors.push(msg.text())
          }
        })
        
        if (consoleErrors.length > 0) {
          console.warn(`  ❌ ${consoleErrors.length} console errors:`)
          consoleErrors.slice(0, 3).forEach(err => console.warn(`     - ${err.substring(0, 60)}...`))
        } else {
          console.log('  ✅ No console errors')
        }

        // 5. Check heading hierarchy
        const headings = await page.$$eval('h1, h2, h3, h4', heads =>
          heads.map(h => h.tagName)
        )
        if (headings.includes('H3') && !headings.includes('H2')) {
          console.warn('  ⚠️  Heading hierarchy issue: h3 without h2')
        } else {
          console.log('  ✅ Heading hierarchy looks good')
        }

        console.log('')
      } catch (err) {
        console.error(`  ❌ Error: ${err.message}\n`)
      }
    }

    console.log('✅ Accessibility audit complete')
  } catch (err) {
    console.error('Error:', err)
  } finally {
    await browser.close()
  }
})()
