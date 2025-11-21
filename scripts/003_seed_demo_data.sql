-- Seed demo data for testing

-- Demo user
INSERT INTO users (email, password_hash, full_name, phone_number) VALUES
('demo@mpesaguardian.com', '$2a$10$X8w7vN8j7KP9xYZ5qW3jOeu8Kq7nJ4pL6mR2sT9vU1wX3yA5bC7dE', 'Demo Business Owner', '+254712345678')
ON CONFLICT (email) DO NOTHING;

-- Demo business
INSERT INTO businesses (user_id, business_name, paybill_number, business_type)
SELECT id, 'Demo Electronics Shop', '174379', 'Retail'
FROM users WHERE email = 'demo@mpesaguardian.com'
ON CONFLICT (paybill_number) DO NOTHING;

-- Sample transactions
INSERT INTO transactions (
    business_id, 
    transaction_id, 
    transaction_type, 
    trans_amount, 
    business_short_code,
    bill_ref_number,
    msisdn,
    first_name,
    last_name,
    trans_time
)
SELECT 
    b.id,
    'QXZ' || LPAD((ROW_NUMBER() OVER ())::TEXT, 8, '0'),
    'Pay Bill',
    (ARRAY[500.00, 1200.00, 3500.00, 750.00, 8900.00, 15000.00, 450.00, 2100.00, 5500.00, 1800.00])[s.n],
    '174379',
    'INV' || LPAD(s.n::TEXT, 4, '0'),
    '+25472' || LPAD((1000000 + (s.n * 12345))::TEXT, 7, '0'),
    (ARRAY['John', 'Jane', 'Peter', 'Mary', 'David', 'Sarah', 'Michael', 'Lucy', 'James', 'Grace'])[s.n],
    (ARRAY['Doe', 'Smith', 'Johnson', 'Wilson', 'Brown', 'Taylor', 'Anderson', 'White', 'Harris', 'Martin'])[s.n],
    CURRENT_TIMESTAMP - INTERVAL '1 hour' * (10 - s.n)
FROM 
    businesses b,
    generate_series(1, 10) AS s(n)
WHERE 
    b.paybill_number = '174379'
ON CONFLICT (transaction_id) DO NOTHING;
