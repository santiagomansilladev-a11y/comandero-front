-- Create database if not exists (optional, usually done manually)
-- CREATE DATABASE IF NOT EXISTS comandero;
-- USE comandero;

-- Waiters / Users
CREATE TABLE IF NOT EXISTS waiters (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    pin VARCHAR(10) NOT NULL
);

-- Categories
CREATE TABLE IF NOT EXISTS categories (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    icon VARCHAR(50),
    image VARCHAR(255) -- Added image URL support
);

-- Modifiers (Reusable definitions)
CREATE TABLE IF NOT EXISTS modifiers (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL DEFAULT 0.00
);

-- Products
CREATE TABLE IF NOT EXISTS products (
    id VARCHAR(36) PRIMARY KEY,
    category_id VARCHAR(36),
    name VARCHAR(255) NOT NULL,
    description TEXT, -- Added description
    price DECIMAL(10, 2) NOT NULL,
    image VARCHAR(255), -- Added image URL support
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
    INDEX idx_category (category_id), -- Added index for performance
    INDEX idx_name (name) -- Added index for search
);

-- Product Modifiers (Many-to-Many connection: Product can have allowed modifiers)
-- This table defines which modifiers are AVAILABLE for a product.
CREATE TABLE IF NOT EXISTS product_modifiers (
    product_id VARCHAR(36),
    modifier_id VARCHAR(36),
    PRIMARY KEY (product_id, modifier_id),
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    FOREIGN KEY (modifier_id) REFERENCES modifiers(id) ON DELETE CASCADE
);

-- Tables
CREATE TABLE IF NOT EXISTS restaurant_tables ( -- 'tables' is a reserved keyword in some SQL dialects
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    status ENUM('FREE', 'OCCUPIED', 'PAYMENT_PENDING') DEFAULT 'FREE',
    UNIQUE(name)
);

-- Orders
CREATE TABLE IF NOT EXISTS orders (
    id VARCHAR(36) PRIMARY KEY,
    table_id VARCHAR(36),
    waiter_id VARCHAR(36),
    status ENUM('OPEN', 'CLOSED', 'CANCELLED', 'PAID') DEFAULT 'OPEN',
    total DECIMAL(10, 2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (table_id) REFERENCES restaurant_tables(id) ON DELETE SET NULL,
    FOREIGN KEY (waiter_id) REFERENCES waiters(id) ON DELETE SET NULL,
    INDEX idx_table_status (table_id, status) -- Added index for active orders queries
);

-- Order Items
CREATE TABLE IF NOT EXISTS order_items (
    id VARCHAR(36) PRIMARY KEY,
    order_id VARCHAR(36) NOT NULL,
    product_id VARCHAR(36),
    name VARCHAR(255) NOT NULL, -- Snapshot of product name
    price DECIMAL(10, 2) NOT NULL, -- Snapshot of product price
    quantity INT NOT NULL DEFAULT 1,
    sent_to_kitchen BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
);

-- Order Item Modifiers (The actual modifiers selected for a specific item in an order)
CREATE TABLE IF NOT EXISTS order_item_selected_modifiers (
    id VARCHAR(36) PRIMARY KEY,
    order_item_id VARCHAR(36) NOT NULL,
    modifier_id VARCHAR(36),
    name VARCHAR(255) NOT NULL, -- Snapshot
    price DECIMAL(10, 2) NOT NULL, -- Snapshot
    FOREIGN KEY (order_item_id) REFERENCES order_items(id) ON DELETE CASCADE,
    FOREIGN KEY (modifier_id) REFERENCES modifiers(id) ON DELETE SET NULL
);

-- Seed Data (from mock.ts) --
-- Waiters
INSERT INTO waiters (id, name, pin) VALUES
('1', 'Daniel', '1234'),
('2', 'Maria', '0000'),
('3', 'Juan', '1111')
ON DUPLICATE KEY UPDATE name=VALUES(name), pin=VALUES(pin);

-- Categories
INSERT INTO categories (id, name, icon, image) VALUES
('cat_drinks', 'Bebidas', 'cup', 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800'),
('cat_starters', 'Entrantes', 'star', 'https://images.unsplash.com/photo-1541529086526-db283c563270?w=800'),
('cat_main', 'Principales', 'utensils', 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800'),
('cat_dessert', 'Postres', 'ice-cream', 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800')
ON DUPLICATE KEY UPDATE name=VALUES(name), icon=VALUES(icon), image=VALUES(image);

-- Modifiers
INSERT INTO modifiers (id, name, price) VALUES
('rare', 'Poco hecho', 0.00),
('medium', 'Al punto', 0.00),
('well', 'Muy hecho', 0.00),
('extra_cheese', 'Extra Queso', 1.00),
('no_onion', 'Sin Cebolla', 0.00),
('spicy', 'Picante', 0.50),
('ice', 'Con Hielo', 0.00),
('lemon', 'Con Limón', 0.00)
ON DUPLICATE KEY UPDATE name=VALUES(name), price=VALUES(price);

-- Products
INSERT INTO products (id, category_id, name, description, price, image) VALUES
('coke', 'cat_drinks', 'Coca Cola', 'Refresco de cola refrescante', 2.50, 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800'),
('water', 'cat_drinks', 'Agua Mineral', 'Agua mineral natural 500ml', 1.50, 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=800'),
('wine', 'cat_drinks', 'Vino Tinto', 'Copa de vino tinto de la casa', 3.50, 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800'),
('beer', 'cat_drinks', 'Cerveza', 'Caña de cerveza rubia', 2.00, 'https://images.unsplash.com/photo-1600788886242-5c96aabe3757?w=800'),
('salad', 'cat_starters', 'Ensalada César', 'Lechuga, crutones, queso parmesano y salsa césar', 8.00, 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=800'),
('soup', 'cat_starters', 'Sopa del Día', 'Pregunte al camarero por la sopa de hoy', 5.00, 'https://images.unsplash.com/photo-1547592166-23acbe346499?w=800'),
('croquetas', 'cat_starters', 'Croquetas Caseras', 'Ración de 6 croquetas de jamón', 7.50, 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800'),
('steak', 'cat_main', 'Entrecot', 'Entrecot de ternera de 300g a la parrilla', 18.00, 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800'),
('burger', 'cat_main', 'Hamburguesa', 'Carne de vacuno, lechuga, tomate y queso', 12.00, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800'),
('pasta', 'cat_main', 'Pasta Carbonara', 'Espaguetis con salsa carbonara auténtica', 10.00, 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800'),
('cake', 'cat_dessert', 'Tarta de Queso', 'Tarta de queso casera con mermelada de arándanos', 5.00, 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800'),
('icecream', 'cat_dessert', 'Helado', 'Dos bolas de helado (Vainilla, Chocolate o Fresa)', 3.50, 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=800')
ON DUPLICATE KEY UPDATE category_id=VALUES(category_id), name=VALUES(name), description=VALUES(description), price=VALUES(price), image=VALUES(image);

-- Product Modifiers (Linking Products to Modifiers)
INSERT INTO product_modifiers (product_id, modifier_id) VALUES
('steak', 'rare'),
('steak', 'medium'),
('steak', 'well'),
('burger', 'extra_cheese'),
('burger', 'no_onion'),
('burger', 'spicy'),
('coke', 'ice'),
('coke', 'lemon'),
('water', 'ice'),
('water', 'lemon')
ON DUPLICATE KEY UPDATE product_id=product_id; 

-- Tables (1 to 12)
INSERT INTO restaurant_tables (id, name, status) VALUES
('table_1', 'Mesa 1', 'FREE'),
('table_2', 'Mesa 2', 'FREE'),
('table_3', 'Mesa 3', 'FREE'),
('table_4', 'Mesa 4', 'FREE'),
('table_5', 'Mesa 5', 'FREE'),
('table_6', 'Mesa 6', 'FREE'),
('table_7', 'Mesa 7', 'FREE'),
('table_8', 'Mesa 8', 'FREE'),
('table_9', 'Mesa 9', 'FREE'),
('table_10', 'Mesa 10', 'FREE'),
('table_11', 'Mesa 11', 'FREE'),
('table_12', 'Mesa 12', 'FREE')
ON DUPLICATE KEY UPDATE name=VALUES(name);

