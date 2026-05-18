import { Selector } from 'testcafe'

fixture('Products')
  .page('http://localhost:3000/shop')

test('User can see products list', async t => {
  await t
    .expect(Selector('[class*="ProductCard"], [class*="product"]').exists).ok({ timeout: 5000 })
})

test('User can click on product', async t => {
  await t
    .click(Selector('[class*="ProductCard"], [class*="product"]').nth(0))
    .expect(Selector('body').innerText).contains(/price|details|description/i, { timeout: 5000 })
})

test('Product card has add to cart button', async t => {
  await t
    .expect(Selector('button').withText(/Add/i).exists).ok({ timeout: 5000 })
})
