class LoginPage {
  usernameField = '#user-name'
  passwordField = '#password'
  loginButton = '#login-button'
  errorMessage = '[data-test="error"]'

  visit() {
    cy.visit('https://www.saucedemo.com/')
  }

  enterUsername(username) {
    cy.get(this.usernameField).type(username)
  }

  enterPassword(password) {
    cy.get(this.passwordField).type(password)
  }

  clickLogin() {
    cy.get(this.loginButton).click()
  }
}

export default LoginPage
