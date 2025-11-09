-- Create Database
CREATE DATABASE IF NOT EXISTS cookie_cravings;
USE cookie_cravings;

-- ==========================
-- Table: admin
-- ==========================
CREATE TABLE IF NOT EXISTS admin (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200),
    phone VARCHAR(10),
    email VARCHAR(300),
    password VARCHAR(1000)
);

-- ==========================
-- Table: customer
-- ==========================
CREATE TABLE IF NOT EXISTS customer (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200),
    phone VARCHAR(15),
    email VARCHAR(300) UNIQUE,
    password VARCHAR(1000),
    address VARCHAR(500)
);

-- ==========================
-- Table: seller
-- ==========================
CREATE TABLE IF NOT EXISTS seller (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200),
    email VARCHAR(300) UNIQUE,
    phone VARCHAR(15),
    password VARCHAR(1000),
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending'
);

-- ==========================
-- Table: product
-- ==========================
CREATE TABLE IF NOT EXISTS product (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    price DECIMAL(10,2),
    quantity INT,
    description TEXT,
    seller_id INT,
    FOREIGN KEY (seller_id) REFERENCES seller(id) ON DELETE CASCADE
);

-- ==========================
-- Table: `order` (reserved keyword)
-- ==========================
CREATE TABLE IF NOT EXISTS `order` (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NULL,
    product_id INT NULL,
    order_date DATE NULL,
    status VARCHAR(50) NULL,
    FOREIGN KEY (customer_id) REFERENCES customer(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES product(id) ON DELETE CASCADE
);
