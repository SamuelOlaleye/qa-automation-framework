# End-to-End QA Automation Framework

![QA Automation CI](https://github.com/SamuelOlaleye/qa-automation-framework/actions/workflows/ci.yml/badge.svg)

A full-stack test automation framework built from scratch to validate both **UI user journeys** and **REST API lifecycles** against [Automation Exercise](https://automationexercise.com), integrated into continuous delivery via **GitHub Actions**.

---

## Tech Stack & Architecture

* **UI Automation:** Cypress (JavaScript) structured with the **Page Object Model (POM)** design pattern
* **API Testing:** Postman & Newman CLI with dynamic pre-request data generation, environment variable chaining, and automated teardown
* **Hybrid Test Strategy:** Programmatic API user seeding (`cy.request`) paired with UI verification and post-test cleanup for fast, isolated, deterministic execution
* **CI/CD:** GitHub Actions executing both Postman/Newman API suites and headless Chrome Cypress E2E specs on every push and pull request

---

## Project Structure

```text
qa-automation-framework/
├── .github/
│   └── workflows/
│       └── ci.yml                                           # GitHub Actions CI pipeline (Newman + Cypress)
├── cypress/
│   ├── e2e/
│   │   ├── auth.cy.js                                       # Login validation & hybrid API-seeded auth flow
│   │   └── products.cy.js                                   # Product catalog & search E2E tests
│   ├── pages/
│   │   ├── HomePage.js                                      # Header navigation & session locators/actions
│   │   ├── LoginPage.js                                     # Login & signup form locators/actions
│   │   └── ProductsPage.js                                  # Product listing & search locators/actions
│   └── support/
├── postman-collections/
│   ├── automation-exercise-api.postman_collection.json      # CRUD + login verification API suite
│   └── automation-exercise-prod.postman_environment.json    # Environment variables (baseUrl, dynamic user state)
├── cypress.config.js                                        # Cypress configuration (baseUrl, Chrome, viewport)
└── package.json                                             # Project dependencies & npm test scripts