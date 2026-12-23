// The practice database of n8n week 13 (a small shop), as SQL statements. The sql drills build a fresh copy of it for
// every check (sql.js, which is SQLite): the SQL taught here is the part that reads the same in Postgres.
module.exports = [
  'CREATE TABLE customers (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  email TEXT NOT NULL UNIQUE,\n  city TEXT\n);',
  "CREATE TABLE orders (\n  id INTEGER PRIMARY KEY,\n  customer_id INTEGER NOT NULL REFERENCES customers(id),\n  total NUMERIC NOT NULL,\n  status TEXT NOT NULL,\n  created_at TEXT NOT NULL\n);",
  'CREATE TABLE order_items (\n  order_id INTEGER NOT NULL REFERENCES orders(id),\n  sku TEXT NOT NULL,\n  qty INTEGER NOT NULL,\n  price NUMERIC NOT NULL\n);',
  "INSERT INTO customers (id, name, email, city) VALUES\n  (1, 'Sara Ali', 'sara@shop.com', 'Riyadh'),\n  (2, 'Omar Nabil', 'omar@mail.net', 'Jeddah'),\n  (3, 'Lina Adel', 'lina@corp.org', 'Riyadh'),\n  (4, 'Karim Saad', 'karim@mail.net', 'Dammam'),\n  (5, 'Huda Fahd', 'huda@shop.com', NULL),\n  (6, 'Yusuf Hani', 'yusuf@corp.org', 'Jeddah');",
  "INSERT INTO orders (id, customer_id, total, status, created_at) VALUES\n  (101, 1, 300, 'paid', '2026-12-01'),\n  (102, 2, 90, 'pending', '2026-12-02'),\n  (103, 1, 1500, 'paid', '2026-12-05'),\n  (104, 3, 45.5, 'refunded', '2026-12-07'),\n  (105, 4, 820, 'paid', '2026-12-10'),\n  (106, 2, 260, 'paid', '2026-12-12'),\n  (107, 3, 1200, 'pending', '2026-12-15'),\n  (108, 1, 75, 'paid', '2026-12-18'),\n  (109, 4, 640, 'refunded', '2026-12-20'),\n  (110, 2, 30, 'paid', '2026-12-22');",
  "INSERT INTO order_items (order_id, sku, qty, price) VALUES\n  (101, 'pen', 5, 20), (101, 'pad', 10, 20),\n  (102, 'pad', 3, 30),\n  (103, 'bag', 5, 240), (103, 'pen', 15, 20),\n  (104, 'ink', 1, 45.5),\n  (105, 'bag', 3, 240), (105, 'pen', 5, 20),\n  (106, 'pad', 8, 20), (106, 'pen', 5, 20),\n  (107, 'bag', 5, 240),\n  (108, 'pen', 3, 25),\n  (109, 'bag', 2, 240), (109, 'pad', 8, 20),\n  (110, 'ink', 1, 30);"
];
