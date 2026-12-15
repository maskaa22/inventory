
CREATE TABLE users (
  id INT NOT NULL AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'user',
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY email (email)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE refresh_tokens (
  id INT NOT NULL AUTO_INCREMENT,
  user_id INT NOT NULL,
  token VARCHAR(255) NOT NULL,
  expires_at DATETIME NOT NULL,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY user_id (user_id),
  CONSTRAINT refresh_tokens_ibfk_1
    FOREIGN KEY (user_id)
    REFERENCES users (id)
    ON DELETE CASCADE
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE orders (
  id INT NOT NULL AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  date DATETIME NOT NULL,
  description TEXT,
  user_id INT NOT NULL,
  PRIMARY KEY (id),
  KEY fk_orders_users (user_id),
  CONSTRAINT fk_orders_users
    FOREIGN KEY (user_id)
    REFERENCES users (id)
    ON DELETE CASCADE
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE products (
  id INT NOT NULL AUTO_INCREMENT,
  serial_number INT NOT NULL,
  is_new TINYINT(1) NOT NULL DEFAULT 1,
  photo VARCHAR(500) DEFAULT NULL,
  title VARCHAR(255) NOT NULL,
  type VARCHAR(100) NOT NULL,
  specification TEXT,
  guarantee_start DATETIME DEFAULT NULL,
  guarantee_end DATETIME DEFAULT NULL,
  order_id INT NOT NULL,
  date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  status ENUM('available', 'in_repair') NOT NULL DEFAULT 'available',
  PRIMARY KEY (id),
  KEY fk_products_orders (order_id),
  CONSTRAINT fk_products_orders
    FOREIGN KEY (order_id)
    REFERENCES orders (id)
    ON DELETE CASCADE
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE product_prices (
  id INT NOT NULL AUTO_INCREMENT,
  product_id INT NOT NULL,
  value DECIMAL(10,2) NOT NULL,
  symbol VARCHAR(3) NOT NULL,
  isDefault TINYINT(1) NOT NULL DEFAULT 0,
  PRIMARY KEY (id),
  KEY fk_product_prices_products (product_id),
  CONSTRAINT fk_product_prices_products
    FOREIGN KEY (product_id)
    REFERENCES products (id)
    ON DELETE CASCADE
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_0900_ai_ci;
