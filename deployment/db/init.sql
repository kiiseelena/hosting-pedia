CREATE TABLE IF NOT EXISTS packages (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    features TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO packages (name, price, features) VALUES
('Starter', 15000.00, '1 Website\n10 GB Storage\nUnmetered Bandwidth\nFree SSL'),
('Pro', 35000.00, 'Unlimited Websites\n50 GB Storage\nUnmetered Bandwidth\nFree SSL\nFree Domain'),
('Enterprise', 90000.00, 'Unlimited Websites\nUnlimited Storage\nUnmetered Bandwidth\nFree SSL\nFree Domain\nDedicated IP');
