import { Selector } from 'testcafe'

fixture('Cart')
  .page('http://localhost:3000')

test('User can view cart page', async t => {
  await t
    .click(Selector('a, button').withText(/Cart|Shopping Cart/i))
    .expect(Selector('body').innerText).contains(/cart/i, { timeout: 5000 })
})

test('User can add product to cart', async t => {
  await t
    .navigateTo('http://localhost:3000/shop')
    .wait(2000)
    .click(Selector('[class*="ProductCard"], [class*="product"]').nth(0))
    .wait(1000)
    .click(Selector('button').withText(/Add/i))
    .expect(Selector('body').innerText).contains(/cart|added/i)
})

test('Cart shows on navigation', async t => {
  await t
    .navigateTo('http://localhost:3000')
    .expect(Selector('a, button').withText(/Cart/i).exists).ok()
})
