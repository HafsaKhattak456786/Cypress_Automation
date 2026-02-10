import LoginPage from '../pages/LoginPage'
import ProductsPage from '../pages/ProductsPage'

describe('Product Navigation Test', () => {
  const loginPage = new LoginPage()
  const productsPage = new ProductsPage()

  it('should validate products and add item to cart', () => {
    loginPage.visit()
    loginPage.enterUsername('standard_user')
    loginPage.enterPassword('secret_sauce')
    loginPage.clickLogin()

    productsPage.validateProductsVisible()
    productsPage.addProductToCart()
    productsPage.openCart()

    cy.url().should('include', '/cart.html')
  })
})
