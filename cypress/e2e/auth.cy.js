import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";

describe("Authentication Flow (POM + API Seeding)", () => {
  const uniqueEmail = `sam.gemily.${Date.now()}@testqa.com`;
  const password = "Password123!";
  const fullName = "Sam Gemily";

  before(() => {
    // Seed a fresh test account via API before running UI login tests
    cy.request({
      method: "POST",
      url: "/api/createAccount",
      form: true,
      body: {
        name: fullName,
        email: uniqueEmail,
        password: password,
        title: "Mr",
        birth_date: "10",
        birth_month: "05",
        birth_year: "1992",
        firstname: "Sam",
        lastname: "Gemily",
        company: "QA Lab",
        address1: "12 Test Lane",
        address2: "Suite 4",
        country: "United Kingdom",
        zipcode: "ST1 1AA",
        state: "Staffordshire",
        city: "Stoke-on-Trent",
        mobile_number: "07700900123",
      },
    }).then((response) => {
      expect(response.status).to.eq(200);
      const body = JSON.parse(response.body);
      expect(body.responseCode).to.eq(201);
    });
  });

  after(() => {
    // Clean up test user after suite completes
    cy.request({
      method: "DELETE",
      url: "/api/deleteAccount",
      form: true,
      body: {
        email: uniqueEmail,
        password: password,
      },
    }).then((response) => {
      expect(response.status).to.eq(200);
      const body = JSON.parse(response.body);
      expect(body.responseCode).to.eq(200);
    });
  });

  beforeEach(() => {
    HomePage.visit();
  });

  it("displays an error message when logging in with invalid credentials", () => {
    HomePage.clickSignupLogin();
    LoginPage.login("invalid.user@testqa.com", "WrongPass999!");
    LoginPage.elements.loginErrorMessage().should("be.visible");
  });

  it("logs in successfully with valid credentials and logs out cleanly", () => {
    HomePage.clickSignupLogin();
    LoginPage.login(uniqueEmail, password);

    HomePage.elements
      .loggedInUserBanner()
      .should("be.visible")
      .and("contain.text", fullName);

    HomePage.clickLogout();
    cy.url().should("include", "/login");
  });
});