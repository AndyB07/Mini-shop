import { Selector } from 'testcafe'

fixture('Authentication')
  .page('http://localhost:3000')

test('User can navigate to login page', async t => {
  await t
    .click(Selector('a, button').withText(/Login|Sign In/i))
    .expect(Selector('h1, h2, form').withText(/login|sign in/i).exists).ok({ timeout: 5000 })
})

test('User can navigate to register page', async t => {
  await t
    .navigateTo('http://localhost:3000/register')
    .expect(Selector('input[name="name"]').exists).ok({ timeout: 5000 })
})

test('Login form has required fields', async t => {
  await t
    .navigateTo('http://localhost:3000/login')
    .expect(Selector('input[name="email"]').exists).ok()
    .expect(Selector('input[name="password"]').exists).ok()
    .expect(Selector('button[type="submit"]').exists).ok()
})

test('Register form has required fields', async t => {
  await t
    .navigateTo('http://localhost:3000/register')
    .expect(Selector('input[name="name"]').exists).ok()
    .expect(Selector('input[name="email"]').exists).ok()
    .expect(Selector('input[name="password"]').exists).ok()
})
