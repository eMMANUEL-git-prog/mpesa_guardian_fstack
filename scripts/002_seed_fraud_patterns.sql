-- Seed initial fraud detection patterns

INSERT INTO fraud_patterns (pattern_type, description, indicators, weight) VALUES
(
    'unusual_amount',
    'Transaction amount significantly deviates from historical average',
    '{"threshold_multiplier": 3, "check_type": "amount_deviation"}',
    0.35
),
(
    'unusual_time',
    'Transaction occurs at unusual hours (late night/early morning)',
    '{"start_hour": 23, "end_hour": 5, "check_type": "time_anomaly"}',
    0.20
),
(
    'rapid_succession',
    'Multiple transactions from same number within short time window',
    '{"time_window_minutes": 5, "min_transaction_count": 3, "check_type": "velocity"}',
    0.40
),
(
    'new_customer_large_amount',
    'First-time customer with unusually large transaction',
    '{"threshold_amount": 50000, "check_type": "new_customer_risk"}',
    0.25
),
(
    'round_number_pattern',
    'Multiple round number transactions suggesting testing behavior',
    '{"round_numbers": [1000, 5000, 10000, 50000], "check_type": "pattern_matching"}',
    0.15
),
(
    'geographic_anomaly',
    'Transaction from unusual geographic location based on phone prefix',
    '{"suspicious_prefixes": ["0700", "0701"], "check_type": "geographic"}',
    0.10
);
