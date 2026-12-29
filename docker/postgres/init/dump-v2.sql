-- ============================================================
-- Схема auth (AuthService)
-- ============================================================
CREATE SCHEMA IF NOT EXISTS auth;

CREATE TABLE auth.roles (
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name varchar(50) NOT NULL,
    alias varchar(50) NOT NULL UNIQUE
);

INSERT INTO auth.roles (name, alias) VALUES
    ('Пользователь', 'user'),
    ('Администратор', 'admin'),
    ('Владелец', 'owner');

CREATE TABLE auth.users (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name varchar(50) NOT NULL,
    surname varchar(50) NOT NULL,
    patronymic varchar(50),
    email varchar(250) NOT NULL UNIQUE,
    login varchar(50) NOT NULL UNIQUE,
    password_hash varchar(255) NOT NULL,
    role_id integer NOT NULL REFERENCES auth.roles(id),
    is_banned boolean NOT NULL DEFAULT false,
    token_version integer NOT NULL DEFAULT 0,
    privacy_policy_accepted_at timestamptz,
    personal_data_consent_at timestamptz,
    consent_ip_address varchar(45),
    consent_document_version varchar(20),
    created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_auth_users_role_id ON auth.users(role_id);
CREATE INDEX idx_auth_users_email ON auth.users(email);
CREATE INDEX idx_auth_users_login ON auth.users(login);

-- ============================================================
-- Схема user_service (UserService)
-- ============================================================
CREATE SCHEMA IF NOT EXISTS user_service;

CREATE TABLE user_service.user_cosmetics (
    user_id bigint NOT NULL,
    cosmetic_id bigint NOT NULL,
    PRIMARY KEY (user_id, cosmetic_id)
);

CREATE TABLE user_service.user_wishlist (
    user_id bigint NOT NULL,
    cosmetic_id bigint NOT NULL,
    PRIMARY KEY (user_id, cosmetic_id)
);

-- ============================================================
-- Схема wallet (WalletService)
-- ============================================================
CREATE SCHEMA IF NOT EXISTS wallet;

CREATE TABLE wallet.transaction_types (
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name varchar(50) NOT NULL,
    alias varchar(50) NOT NULL UNIQUE
);

INSERT INTO wallet.transaction_types (name, alias) VALUES
    ('Пополнение баланса', 'deposit'),
    ('Покупка косметики', 'purchase'),
    ('Возврат средств', 'refund'),
    ('Начисление администратором', 'admin_accrual'),
    ('Списание администратором', 'admin_deduction');

CREATE TABLE wallet.transaction_statuses (
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name varchar(50) NOT NULL,
    alias varchar(50) NOT NULL UNIQUE
);

INSERT INTO wallet.transaction_statuses (name, alias) VALUES
    ('В обработке', 'pending'),
    ('Успешно', 'success'),
    ('Ошибка', 'failed'),
    ('Отменено пользователем', 'canceled');

CREATE TABLE wallet.wallets (
    user_id bigint PRIMARY KEY,
    balance numeric(10,2) NOT NULL DEFAULT 0.00
);

CREATE TABLE wallet.transactions (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id bigint NOT NULL,
    amount numeric(10,2) NOT NULL,
    type_id integer NOT NULL REFERENCES wallet.transaction_types(id),
    status_id integer NOT NULL REFERENCES wallet.transaction_statuses(id),
    comment varchar(255),
    created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_wallet_transactions_user_id ON wallet.transactions(user_id);
CREATE INDEX idx_wallet_transactions_created_at ON wallet.transactions(created_at);

-- ============================================================
-- Схема cosmetic (CosmeticService)
-- ============================================================
CREATE SCHEMA IF NOT EXISTS cosmetic;

CREATE TABLE cosmetic.cosmetic_types (
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name varchar(50) NOT NULL,
    alias varchar(50) NOT NULL UNIQUE
);

INSERT INTO cosmetic.cosmetic_types (name, alias) VALUES
    ('Плащ', 'cape'),
    ('Головной убор', 'hat'),
    ('Крылья', 'wings');

CREATE TABLE cosmetic.cosmetic_items (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name varchar(250) NOT NULL,
    type_id integer NOT NULL REFERENCES cosmetic.cosmetic_types(id),
    price numeric(10,2) NOT NULL,
    image_url varchar(255) NOT NULL DEFAULT '/images/default.png',
    deleted_at timestamptz
);

CREATE INDEX idx_cosmetic_items_type_id ON cosmetic.cosmetic_items(type_id);