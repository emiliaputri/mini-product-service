CREATE TABLE IF NOT EXISTS products (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price INT NOT NULL
);

INSERT INTO products (id, name, price) VALUES
    (1, 'keyboard', '150000'),
    (2, 'Pensil', '75000'),
    (3, 'Mouse', '100000'),
    (4, 'Monitor', '2000000'),
    (5, 'Laptop', '5000000');