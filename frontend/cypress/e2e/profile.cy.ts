import { SELECTORS } from "../support/selectors";
import { generateEmail, generateLogin } from "../support/utils";

describe("User Profile Management", () => {
  beforeEach(() => {
    cy.acceptCookies();
    cy.loginAsUser();
    cy.visit("/profile");
  });

  it("Пользователь может успешно отредактировать свой профиль", () => {
    const newName = "Новоеимя";
    const newSurname = "Новаяфамилия";

    cy.intercept("PATCH", "**/api/users/*").as("updateProfile"); // Перехватываем ДО клика

    cy.get(SELECTORS.profile.editBtn).click();

    cy.get(SELECTORS.profile.editName).clear().type(newName);
    cy.get(SELECTORS.profile.editSurname).clear().type(newSurname);

    cy.get(SELECTORS.profile.saveBtn).click();

    // Ждем запрос. Если его нет, Cypress упадет и покажет, что мы нажали зря
    cy.wait("@updateProfile").its("response.statusCode").should("eq", 200);

    cy.get(SELECTORS.profile.editName).should("not.exist");
    cy.contains(newName).should("be.visible");
  });

  it("Пользователь может отменить редактирование профиля", () => {
    cy.get(SELECTORS.profile.editBtn).click();
    cy.get(SELECTORS.profile.editName).clear().type("ТекстКоторыйСотрется");
    cy.get(SELECTORS.profile.cancelBtn).click();

    cy.get(SELECTORS.profile.editName).should("not.exist");
    cy.contains("ТекстКоторыйСотрется").should("not.exist");
  });

  it("Защита от XSS-инъекций при редактировании профиля", () => {
    const xssPayload = '<script>alert("hacked")</script>';

    cy.visit("/profile", {
      onBeforeLoad(win) {
        cy.stub(win, "alert").as("alertStub");
      },
    });

    cy.get(SELECTORS.profile.editBtn).click();
    cy.get(SELECTORS.profile.editName)
      .clear()
      .type(xssPayload, { parseSpecialCharSequences: false });

    cy.intercept("PATCH", "**/api/users/*").as("updateProfile");
    cy.get(SELECTORS.profile.saveBtn).click();

    cy.get("@updateProfile.all").should("have.length", 0);

    cy.contains("Только кириллица, с заглавной буквы").should("be.visible");

    cy.get(SELECTORS.profile.editName).should("be.visible");
  });

  it("Защита от SQL-инъекций при редактировании профиля (UI)", () => {
    const sqliPayload = "' OR 1=1 --";

    cy.get(SELECTORS.profile.editBtn).click();
    cy.get(SELECTORS.profile.editName)
      .clear()
      .type(sqliPayload, { parseSpecialCharSequences: false });

    cy.intercept("PATCH", "**/api/users/*").as("updateProfile");
    cy.get(SELECTORS.profile.saveBtn).click();

    cy.get("@updateProfile.all").should("have.length", 0);

    cy.contains("Только кириллица, с заглавной буквы").should("be.visible");
  });

  it("Пользователь может пополнить баланс", () => {
    cy.get(SELECTORS.wallet.balance)
      .invoke("text")
      .then((initialBalance) => {
        const initialText = initialBalance.replace(/\s/g, "").replace(",", "");

        cy.get(SELECTORS.wallet.openDepositBtn).click();
        cy.get(SELECTORS.wallet.depositAmount).clear().type("500");

        cy.intercept("POST", "**/api/wallet/deposit").as("depositRequest");
        cy.get(SELECTORS.wallet.depositSubmit).click();

        cy.wait("@depositRequest").its("response.statusCode").should("eq", 200);
        cy.contains("Баланс успешно пополнен").should("be.visible");

        cy.get(SELECTORS.wallet.balance, { timeout: 10000 }).should(
          ($newBalance) => {
            const newBalanceText = $newBalance
              .text()
              .replace(/\s/g, "")
              .replace(",", "");

            expect(Number(newBalanceText)).to.be.greaterThan(
              Number(initialText),
            );
          },
        );
      });
  });
});

describe("Change Password", () => {
  let userEmail: string;
  let userLogin: string;
  const oldPassword = "password123";
  const newPassword = "newpassword123";

  beforeEach(() => {
    cy.acceptCookies();
    userEmail = generateEmail("pwd");
    userLogin = generateLogin("pwd");

    cy.request("POST", "http://localhost:8000/api/auth/register", {
      name: "Пароль",
      surname: "Тест",
      email: userEmail,
      login: userLogin,
      password: oldPassword,
      password_confirmation: oldPassword,
      personal_data_consent: true,
      privacy_policy_accepted: true,
    }).then((resp) => {
      const token = resp.body.token;
      window.localStorage.setItem("itsw_token", token);
      window.localStorage.setItem(
        "itsw_auth",
        JSON.stringify({ state: { user: resp.body.user, token }, version: 0 }),
      );
    });

    cy.visit("/profile");
  });

  it("Пользователь может сменить пароль", () => {
    cy.intercept("PATCH", "**/api/users/*/password").as("changePassword");

    cy.get(SELECTORS.profile.changePasswordBtn).click();
    cy.get(SELECTORS.profile.passwordCurrent).type(oldPassword);
    cy.get(SELECTORS.profile.passwordNew).type(newPassword);
    cy.get(SELECTORS.profile.passwordConfirm).type(newPassword);
    cy.get(SELECTORS.profile.passwordSubmit).click();

    cy.wait("@changePassword").its("response.statusCode").should("eq", 200);
    cy.contains("Пароль успешно изменён").should("be.visible");

    // Модалка закрылась
    cy.get(SELECTORS.profile.passwordNew).should("not.exist");
  });

  it("После смены пароля старый не работает, новый работает", () => {
    cy.intercept("PATCH", "**/api/users/*/password").as("changePassword");

    cy.get(SELECTORS.profile.changePasswordBtn).click();
    cy.get(SELECTORS.profile.passwordCurrent).type(oldPassword);
    cy.get(SELECTORS.profile.passwordNew).type(newPassword);
    cy.get(SELECTORS.profile.passwordConfirm).type(newPassword);
    cy.get(SELECTORS.profile.passwordSubmit).click();
    cy.wait("@changePassword").its("response.statusCode").should("eq", 200);

    // Выходим
    cy.clearLocalStorage();
    cy.acceptCookies();
    cy.visit("/login");

    // Старый пароль не подходит
    cy.intercept("POST", "**/api/auth/login").as("loginRequest");
    cy.get(SELECTORS.auth.loginEmail).type(userEmail);
    cy.get(SELECTORS.auth.loginPassword).type(oldPassword);
    cy.get(SELECTORS.auth.loginSubmit).click();
    cy.wait("@loginRequest").its("response.statusCode").should("eq", 422);
    cy.get(SELECTORS.auth.errorAlert).should("be.visible");

    // Новый пароль подходит
    cy.get(SELECTORS.auth.loginPassword).clear().type(newPassword);
    cy.get(SELECTORS.auth.loginSubmit).click();
    cy.wait("@loginRequest").its("response.statusCode").should("eq", 200);
    cy.url().should("include", "/profile");
  });

  it("Ошибка при неверном текущем пароле", () => {
    cy.intercept("PATCH", "**/api/users/*/password").as("changePassword");

    cy.get(SELECTORS.profile.changePasswordBtn).click();
    cy.get(SELECTORS.profile.passwordCurrent).type("wrongpassword");
    cy.get(SELECTORS.profile.passwordNew).type(newPassword);
    cy.get(SELECTORS.profile.passwordConfirm).type(newPassword);
    cy.get(SELECTORS.profile.passwordSubmit).click();

    cy.wait("@changePassword").its("response.statusCode").should("eq", 422);
    cy.get(SELECTORS.profile.passwordError)
      .should("be.visible")
      .and("contain", "Текущий пароль неверен");
  });

  it("Валидация: короткий пароль блокирует отправку", () => {
    cy.intercept("PATCH", "**/api/users/*/password").as("changePassword");

    cy.get(SELECTORS.profile.changePasswordBtn).click();
    cy.get(SELECTORS.profile.passwordCurrent).type(oldPassword);
    cy.get(SELECTORS.profile.passwordNew).type("123");
    cy.get(SELECTORS.profile.passwordConfirm).type("123");
    cy.get(SELECTORS.profile.passwordSubmit).click();

    cy.get("@changePassword.all").should("have.length", 0);
    cy.contains("Пароль должен быть не менее 8 символов").should("be.visible");
  });

  it("Валидация: несовпадение паролей блокирует отправку", () => {
    cy.intercept("PATCH", "**/api/users/*/password").as("changePassword");

    cy.get(SELECTORS.profile.changePasswordBtn).click();
    cy.get(SELECTORS.profile.passwordCurrent).type(oldPassword);
    cy.get(SELECTORS.profile.passwordNew).type(newPassword);
    cy.get(SELECTORS.profile.passwordConfirm).type("different123");
    cy.get(SELECTORS.profile.passwordSubmit).click();

    cy.get("@changePassword.all").should("have.length", 0);
    cy.contains("Пароли не совпадают").should("be.visible");
  });

  it("Можно отменить смену пароля", () => {
    cy.get(SELECTORS.profile.changePasswordBtn).click();
    cy.get(SELECTORS.profile.passwordCurrent).type(oldPassword);
    cy.contains("Отмена").click();

    cy.get(SELECTORS.profile.passwordNew).should("not.exist");
  });
});
