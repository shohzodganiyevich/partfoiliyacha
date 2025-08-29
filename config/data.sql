-- Active: 1755596423668@@127.0.0.1@3306@powertools
CREATE DATABASE if NOT EXISTS powerTools

USE powertools

CREATE TABLE admin(
    id BIGINT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone_number VARCHAR(255) NOT NULL,
    is_active BOOLEAN NOT NULL,
    is_creator BOOLEAN NOT NULL
);

CREATE TABLE tool(
    id BIGINT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    tool_price DECIMAL(8, 2) NOT NULL
);

CREATE TABLE shop(
    id BIGINT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    ownerId BIGINT NOT NULL,
    phone_number VARCHAR(255) NOT NULL,
    district_id BIGINT NOT NULL,
    address VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    FOREIGN KEY(ownerId) REFERENCES user(id),
    FOREIGN KEY(district_id) REFERENCES district(id)
);
CREATE TABLE shop_tool(
    id BIGINT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    shop_id BIGINT NOT NULL,
    tool_id BIGINT NOT NULL,
    rent_price DECIMAL(8, 2) NOT NULL,
    FOREIGN KEY(tool_id) REFERENCES tool(id),
    FOREIGN KEY(shop_id) REFERENCES shop(id)
);

CREATE TABLE orders (
    id BIGINT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    client_id BIGINT NOT NULL,
    shop_tool_id BIGINT NOT NULL,
    order_date DATE NOT NULL,
    period BIGINT NOT NULL,
    total_price DECIMAL(8, 2) NOT NULL,
    FOREIGN KEY(client_id) REFERENCES user(id),
    FOREIGN KEY(shop_tool_id) REFERENCES shop_tool(id)
);

CREATE TABLE user(
    id BIGINT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    phone_number VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL,
    is_active BOOLEAN NOT NULL,
    role VARCHAR(255) CHECK
        (role IN('client', 'owner')) NOT NULL,
        address VARCHAR(255) NOT NULL
);
CREATE TABLE district(
    id BIGINT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL
);

SHOW TABLES;

DROP DATABASE powerTools