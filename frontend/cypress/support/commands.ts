/// <reference types="cypress" />
/* eslint-disable @typescript-eslint/no-namespace */
import type { User } from "@/entities/user";
import { generateLogin, generateEmail } from "./utils";

const setAuthData = (user: User, token: string) => {
  window.localStorage.setItem("itsw_token", token);
  window.localStorage.setItem(
    "itsw_auth",
    JSON.stringify({
      state: { user, token },
      version: 0,
    }),
  );
};

declare global {
  namespace Cypress {
    interface Chainable {
      loginAsOwner(): Chainable<void>;
      loginAsAdmin(): Chainable<void>;
      loginAsUser(): Chainable<void>;
    }
  }
}

Cypress.Commands.add("acceptCookies", () => {
  cy.window().then((win) => {
    win.localStorage.setItem("cookie_consent", "all");
  });
});

Cypress.Commands.add("loginAsOwner", () => {
  cy.env(["OWNER_PASSWORD"]).then((env) => {
    const password = (env.OWNER_PASSWORD as string) || "owner12345";

    cy.request({
      method: "POST",
      url: "http://localhost:8000/api/auth/login",
      body: { email: "itswowner@example.com", password: password },
    }).then((response) => {
      setAuthData(response.body.user, response.body.token);
      cy.wrap(response.body.token).as("ownerToken"); // <-- Сохраняем токен владельца
    });
  });
});

Cypress.Commands.add("loginAsAdmin", () => {
  cy.env(["OWNER_PASSWORD"]).then((env) => {
    const password = (env.OWNER_PASSWORD as string) || "owner12345";

    cy.request({
      method: "POST",
      url: "http://localhost:8000/api/auth/login",
      body: { email: "itswowner@example.com", password: password },
    }).then((ownerResponse) => {
      const ownerToken = ownerResponse.body.token;

      const email = generateEmail("admin");
      const login = generateLogin("adm");

      cy.request({
        method: "POST",
        url: "http://localhost:8000/api/auth/register",
        body: {
          name: "Админ",
          surname: "Тестов",
          email: email,
          login: login,
          password: "password123",
          password_confirmation: "password123",
          personal_data_consent: true,
          privacy_policy_accepted: true,
        },
      }).then((userResponse) => {
        const newUserId = userResponse.body.user.id;

        cy.request({
          method: "PATCH",
          url: `http://localhost:8000/api/admin/users/${newUserId}/role`,
          headers: { Authorization: `Bearer ${ownerToken}` },
          body: { role_alias: "admin" },
        }).then(() => {
          const updatedUser = {
            ...userResponse.body.user,
            role: { ...userResponse.body.user.role, alias: "admin" },
          };
          setAuthData(updatedUser, userResponse.body.token);
          cy.wrap(userResponse.body.token).as("adminToken");
        });
      });
    });
  });
});

Cypress.Commands.add("loginAsUser", () => {
  const email = generateEmail("user");
  const login = generateLogin("usr");

  cy.request({
    method: "POST",
    url: "http://localhost:8000/api/auth/register",
    body: {
      name: "Юзер",
      surname: "Тестов",
      email: email,
      login: login,
      password: "password123",
      password_confirmation: "password123",
      personal_data_consent: true,
          privacy_policy_accepted: true,
    },
  }).then((response) => {
    setAuthData(response.body.user, response.body.token);
    cy.wrap(response.body.token).as("userToken");
  });
});

export {};
