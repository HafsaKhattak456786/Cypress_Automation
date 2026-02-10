import LoginPage from '../pages/LoginPage'

describe('Login Failure Test', () => {
  const loginPage = new LoginPage()

  it('should show error for invalid login', () => {
    loginPage.visit()
    loginPage.enterUsername('wrong_user')
    loginPage.enterPassword('wrong_pass')
    loginPage.clickLogin()

    cy.get(loginPage.errorMessage)
      .should('be.visible')
      .and('contain', 'Username and password do not match')
  })

  it('should login successfully and land on products page', () => {
  loginPage.visit()
  loginPage.enterUsername('standard_user')
  loginPage.enterPassword('secret_sauce')
  loginPage.clickLogin()

  cy.url().should('include', '/inventory.html')
  cy.get('.title').should('have.text', 'Products')
})

})
