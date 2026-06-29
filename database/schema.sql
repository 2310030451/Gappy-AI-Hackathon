CREATE TABLE IF NOT EXISTS businesses (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  owner_email VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS customers (
  id SERIAL PRIMARY KEY,
  business_id INT REFERENCES businesses(id),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  tag VARCHAR(50),
  spend NUMERIC(10,2) DEFAULT 0
);

CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  business_id INT REFERENCES businesses(id),
  customer_id INT REFERENCES customers(id),
  status VARCHAR(50) NOT NULL,
  total NUMERIC(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS inventory_items (
  id SERIAL PRIMARY KEY,
  business_id INT REFERENCES businesses(id),
  name VARCHAR(255) NOT NULL,
  sku VARCHAR(100) NOT NULL,
  stock INT NOT NULL,
  category VARCHAR(100),
  supplier VARCHAR(255)
);
