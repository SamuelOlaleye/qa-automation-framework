import HomePage from "../pages/HomePage";
import ProductsPage from "../pages/ProductsPage";

describe("Product Catalog & Search Flow (POM)", () => {
  beforeEach(() => {
    HomePage.visit();
    HomePage.clickProducts();
    cy.url().should("include", "/products");
    ProductsPage.elements.pageHeading().should("be.visible");
  });

  it("displays products on the catalog page", () => {
    ProductsPage.elements.productCards().its("length").should("be.greaterThan", 0);
  });

  it("filters products when searching for a term like 'Tshirt'", () => {
    ProductsPage.searchFor("Tshirt");
    ProductsPage.elements.searchedHeading().should("be.visible");
    ProductsPage.elements.productCards().its("length").should("be.greaterThan", 0);
  });
});