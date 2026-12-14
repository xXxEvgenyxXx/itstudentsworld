declare global {
  namespace Cypress {
    interface Chainable {
      acceptCookies(): Chainable<void>;
    }
  }
}

export {};
