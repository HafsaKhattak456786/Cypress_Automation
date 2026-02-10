class ProductsPage {
  productTitle = '.inventory_item_name'
  addToCartButton = '#add-to-cart-sauce-labs-backpack'
  cartIcon = '.shopping_cart_link'

  validateProductsVisible() {
    cy.get(this.productTitle).should('have.length.greaterThan', 0)
  }

  addProductToCart() {
    cy.get(this.addToCartButton).click()
  }

  openCart() {
    cy.get(this.cartIcon).click()
  }
}

export default ProductsPage
