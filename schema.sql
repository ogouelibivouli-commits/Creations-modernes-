CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  price_xaf INTEGER NOT NULL CHECK(price_xaf >= 0),
  image_url TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Décoration',
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  city TEXT NOT NULL DEFAULT 'Port-Gentil',
  address TEXT NOT NULL,
  items_json TEXT NOT NULL,
  total_xaf INTEGER NOT NULL,
  payment_method TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'À confirmer',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (name, description, price_xaf, image_url, category) VALUES
('Vase décoratif', 'Vase élégant pour salon et salle à manger.', 15000, 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=80', 'Décoration'),
('Lampe de table', 'Éclairage doux pour une ambiance chaleureuse.', 28000, 'https://images.unsplash.com/photo-1507300550804-7e1b7b9a9a9b?auto=format&fit=crop&w=900&q=80', 'Luminaires'),
('Coussin design', 'Coussin décoratif au style contemporain.', 8500, 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=80', 'Textile');
