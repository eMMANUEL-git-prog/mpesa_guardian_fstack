# M-Pesa Guardian - Complete Demo Guide

## Overview

This guide will walk you through setting up and demoing all features of M-Pesa Guardian, including user registration, business setup, transaction processing, fraud detection, and STK Push payments.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Setup Instructions](#setup-instructions)
3. [User Registration & Business Setup](#user-registration--business-setup)
4. [Testing Transactions](#testing-transactions)
5. [STK Push Demo](#stk-push-demo)
6. [Fraud Detection Demo](#fraud-detection-demo)
7. [Dashboard Features](#dashboard-features)
8. [API Testing with Postman/curl](#api-testing-with-postmancurl)
9. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Software Requirements

- **Node.js** (v18 or higher)
- **PostgreSQL** (v14 or higher)
- **npm** or **yarn** package manager
- **ngrok** (for M-Pesa callback testing)

### M-Pesa Sandbox Credentials

1. Visit [Safaricom Daraja Portal](https://developer.safaricom.co.ke/)
2. Create an account and log in
3. Create a sandbox app to get:
   - Consumer Key
   - Consumer Secret
   - Passkey (for STK Push)
   - Test Credentials (Shortcode: 174379)

---

## Setup Instructions

### 1. Database Setup

\`\`\`bash

# Start PostgreSQL

sudo service postgresql start

# Create database

psql -U postgres -c "CREATE DATABASE mpesa_guardian;"

# Run migration scripts

cd backend
psql -U postgres -d mpesa_guardian -f ../scripts/001_create_tables.sql
psql -U postgres -d mpesa_guardian -f ../scripts/002_seed_fraud_patterns.sql
psql -U postgres -d mpesa_guardian -f ../scripts/003_seed_demo_data.sql
\`\`\`

### 2. Backend Setup

\`\`\`bash
cd backend

# Install dependencies

npm install

# Configure environment variables

cp .env.example .env

# Edit .env with your credentials

nano .env
\`\`\`

**Required Environment Variables:**
\`\`\`env
DATABASE_URL=postgresql://postgres:password@localhost:5432/mpesa_guardian
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=3001

# M-Pesa Sandbox Credentials

MPESA_CONSUMER_KEY=your_consumer_key_here
MPESA_CONSUMER_SECRET=your_consumer_secret_here
MPESA_SHORTCODE=174379
MPESA_PASSKEY=your_passkey_here
MPESA_CALLBACK_URL=https://your-ngrok-url.ngrok.io/api/mpesa/callback
MPESA_VALIDATION_URL=https://your-ngrok-url.ngrok.io/api/mpesa/validation

NODE_ENV=development
\`\`\`

### 3. Setup ngrok for Callbacks

\`\`\`bash

# Install ngrok (if not already installed)

# Download from: https://ngrok.com/download

# Start ngrok tunnel

ngrok http 3001

# Copy the HTTPS URL (e.g., https://abc123.ngrok.io)

# Update MPESA_CALLBACK_URL and MPESA_VALIDATION_URL in .env

\`\`\`

### 4. Start Backend Server

\`\`\`bash
cd backend
npm start
\`\`\`

You should see:
\`\`\`
Server running on port 3001
Connected to PostgreSQL database
\`\`\`

### 5. Frontend Setup

\`\`\`bash

# In the root directory

npm install

# Start the development server

npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000)

---

## User Registration & Business Setup

### Step 1: Register New User

1. Navigate to **http://localhost:3000**
2. Click **"Get Started"** or **"Sign Up"**
3. Fill in registration form:
   - **Email:** demo@business.com
   - **Password:** SecurePass123
   - **Full Name:** John Doe
4. Click **"Create Account"**

### Step 2: Setup Business Profile

After registration, you'll be redirected to business setup:

1. Fill in business details:
   - **Business Name:** Demo Shop
   - **Paybill Number:** Use a unique number (NOT 174379, that's in seed data)
     - Example: **175000**
   - **Till Number:** (Optional) 654321
   - **Business Type:** Retail
   - **Location:** Nairobi, Kenya
2. Click **"Complete Setup"**

You'll be redirected to the dashboard.

---

## Testing Transactions

### Method 1: Using the Test Transaction Page (Recommended)

1. Go to **Dashboard** → **Test Transaction** (in sidebar)
2. See two tabs: **C2B Simulation** and **STK Push**

#### C2B Simulation (Simulates direct M-Pesa payment)

1. Fill in the form:
   - **Transaction ID:** Auto-generated (e.g., TEST1234567890)
   - **Amount:** 5000
   - **Phone Number:** 254712345678
   - **Names:** Jane, Anne, Kamau
2. Click **"Create Test Transaction"**
3. View the transaction immediately on the dashboard

#### STK Push (Sends payment prompt to phone)

1. Fill in the form:
   - **Phone Number:** 254708374149 (Sandbox test number)
   - **Amount:** 1000
   - **Account Reference:** INV001
   - **Description:** Test Payment
2. Click **"Initiate STK Push"**
3. On sandbox, you can approve/reject the payment
4. Transaction will appear in dashboard when confirmed

### Method 2: Direct API Call

\`\`\`bash

# C2B Simulation

curl -X POST http://localhost:3001/api/mpesa/simulate \
 -H "Content-Type: application/json" \
 -d '{
"phoneNumber": "254712345678",
"amount": 2000,
"billRefNumber": "TestAccount"
}'

# STK Push

curl -X POST http://localhost:3001/api/mpesa/stk-push \
 -H "Content-Type: application/json" \
 -d '{
"phoneNumber": "254708374149",
"amount": 1500,
"accountReference": "INV002",
"transactionDesc": "Product Purchase"
}'
\`\`\`

---

## STK Push Demo

### What is STK Push?

STK Push (Lipa Na M-Pesa Online) sends a payment prompt directly to the customer's phone.

### Testing STK Push

1. **Prerequisites:**

   - Active M-Pesa sandbox account
   - Valid test phone number: **254708374149**
   - ngrok tunnel running

2. **Initiate Payment:**

   - Go to **Test Transaction** → **STK Push** tab
   - Enter phone number: 254708374149
   - Enter amount: 1000
   - Click **"Initiate STK Push"**

3. **In Sandbox:**

   - The M-Pesa menu would appear on a real phone
   - In sandbox, you can simulate approval/cancellation
   - Check the response in the UI

4. **Check Status:**

   - Click **"Query Status"** button
   - Shows if payment was completed/cancelled/pending

5. **View in Dashboard:**
   - Successful payments appear in transaction list
   - Fraud analysis is automatically performed

---

## Fraud Detection Demo

### Understanding Fraud Detection

M-Pesa Guardian uses a rule-based AI engine that analyzes transactions in real-time using 6 risk patterns:

1. **High Value Transactions** - Large amounts (>50,000 KSh)
2. **Round Amount Patterns** - Suspiciously round numbers
3. **Velocity Checks** - Multiple transactions from same phone
4. **Off-Hours Transactions** - Unusual timing (2 AM - 5 AM)
5. **New Customer Behavior** - First transaction from a phone number
6. **Pattern Matching** - Compares against known fraud patterns

### Triggering Fraud Alerts

#### Test Case 1: High Value Transaction

\`\`\`bash

# Amount over 50,000

{
"TransAmount": "75000",
"MSISDN": "254711111111"
}
\`\`\`
**Expected:** High fraud score (60-80)

#### Test Case 2: Rapid Velocity

\`\`\`bash

# Send 5+ transactions from same number within 1 minute

{
"MSISDN": "254722222222"
}
\`\`\`
**Expected:** Critical fraud score (80+)

#### Test Case 3: Round Amount

\`\`\`bash
{
"TransAmount": "100000",
"MSISDN": "254733333333"
}
\`\`\`
**Expected:** Moderate fraud score (40-60)

#### Test Case 4: Combination

\`\`\`bash

# High value + Round amount + Late night

{
"TransAmount": "50000",
"MSISDN": "254744444444",
"TransTime": "20241120030000" # 3 AM
}
\`\`\`
**Expected:** Critical fraud score (90+)

### Viewing Fraud Alerts

1. **Dashboard Home:**

   - Check the **"Fraud Alerts"** widget
   - Shows high-risk transactions

2. **Fraud Page:**

   - Go to **Dashboard** → **Fraud Detection**
   - View all flagged transactions
   - Filter by risk level (Low/Medium/High/Critical)
   - See detailed risk factors

3. **Transaction Details:**
   - Go to **Dashboard** → **Transactions**
   - Click on any transaction
   - View fraud score breakdown
   - See which patterns triggered

---

## Dashboard Features

### 1. Dashboard Home

**URL:** `/dashboard`

**Features:**

- **Key Metrics:** Total transactions, revenue, fraud rate, active customers
- **Transaction Chart:** Visual trend of daily transactions
- **Recent Transactions:** Last 10 transactions with fraud indicators
- **Fraud Alerts:** High-risk transactions requiring attention

### 2. Transactions Page

**URL:** `/dashboard/transactions`

**Features:**

- **Full Transaction List:** All transactions with pagination
- **Search:** By transaction ID, phone number, or customer name
- **Filter:** By status, amount range, date range
- **Export:** Download as CSV
- **Details:** Click to view fraud analysis

### 3. Fraud Detection Page

**URL:** `/dashboard/fraud`

**Features:**

- **Flagged Transactions:** All transactions with fraud scores
- **Risk Level Filters:** Low, Medium, High, Critical
- **Risk Factor Breakdown:** See what triggered each flag
- **Trends:** Fraud rate over time
- **Action Buttons:** Approve/Review/Block

### 4. Test Transaction Page

**URL:** `/dashboard/test-transaction`

**Features:**

- **C2B Simulation:** Simulate direct payments
- **STK Push:** Trigger payment prompts
- **Quick Testing:** Pre-filled fraud scenarios
- **Real-time Results:** Immediate feedback

### 5. Settings Page

**URL:** `/dashboard/settings`

**Features:**

- **Business Profile:** Edit business details
- **M-Pesa Configuration:** Update paybill/till numbers
- **User Profile:** Update name, email, password
- **Fraud Thresholds:** Customize fraud detection rules

---

## API Testing with Postman/curl

### Authentication

**Register:**
\`\`\`bash
curl -X POST http://localhost:3001/api/auth/register \
 -H "Content-Type: application/json" \
 -d '{
"email": "test@example.com",
"password": "Password123",
"full_name": "Test User"
}'
\`\`\`

**Login:**
\`\`\`bash
curl -X POST http://localhost:3001/api/auth/login \
 -H "Content-Type: application/json" \
 -d '{
"email": "test@example.com",
"password": "Password123"
}'
\`\`\`

Save the returned `token` for authenticated requests.

### Business Management

**Create Business:**
\`\`\`bash
curl -X POST http://localhost:3001/api/business \
 -H "Content-Type: application/json" \
 -H "Authorization: Bearer YOUR_TOKEN" \
 -d '{
"business_name": "My Shop",
"paybill_number": "176000",
"business_type": "Retail",
"location": "Nairobi"
}'
\`\`\`

**Get Business:**
\`\`\`bash
curl -X GET http://localhost:3001/api/business \
 -H "Authorization: Bearer YOUR_TOKEN"
\`\`\`

### Dashboard Stats

\`\`\`bash
curl -X GET http://localhost:3001/api/dashboard/stats \
 -H "Authorization: Bearer YOUR_TOKEN"
\`\`\`

### Transactions

**Get All Transactions:**
\`\`\`bash
curl -X GET "http://localhost:3001/api/transactions?limit=20&offset=0" \
 -H "Authorization: Bearer YOUR_TOKEN"
\`\`\`

**Search Transactions:**
\`\`\`bash
curl -X GET "http://localhost:3001/api/transactions/search?query=254712345678" \
 -H "Authorization: Bearer YOUR_TOKEN"
\`\`\`

### Fraud Detection

**Get Fraud Alerts:**
\`\`\`bash
curl -X GET "http://localhost:3001/api/fraud/alerts?limit=10" \
 -H "Authorization: Bearer YOUR_TOKEN"
\`\`\`

**Get Fraud Stats:**
\`\`\`bash
curl -X GET http://localhost:3001/api/fraud/stats \
 -H "Authorization: Bearer YOUR_TOKEN"
\`\`\`

---

## Troubleshooting

### Common Issues

#### 1. "Business not found" Error

**Problem:** User doesn't have a business profile

**Solution:**

- Complete business setup after registration
- Check database: `SELECT * FROM businesses WHERE user_id = YOUR_USER_ID;`

#### 2. "404 Not Found" on API Calls

**Problem:** Backend not running or wrong URL

**Solution:**

- Ensure backend is running: `cd backend && npm start`
- Verify port 3001 is not in use
- Check API URL is `http://localhost:3001/api/...`

#### 3. STK Push Returns Error

**Problem:** Invalid M-Pesa credentials or expired token

**Solution:**

- Verify credentials in `.env`
- Check passkey is correct
- Ensure ngrok tunnel is running
- Test authentication: check backend logs for "access_token"

#### 4. Transactions Not Appearing

**Problem:** M-Pesa callback not reaching server

**Solution:**

- Verify ngrok is running: `ngrok http 3001`
- Update callback URL in `.env`
- Check ngrok dashboard: http://127.0.0.1:4040
- Look for incoming POST requests

#### 5. Database Connection Error

**Problem:** PostgreSQL not running or wrong credentials

**Solution:**
\`\`\`bash

# Start PostgreSQL

sudo service postgresql start

# Check connection

psql -U postgres -d mpesa_guardian -c "SELECT 1;"

# Verify DATABASE_URL in .env

\`\`\`

#### 6. CORS Errors

**Problem:** Frontend can't connect to backend

**Solution:**

- Backend already has CORS enabled for `http://localhost:3000`
- Check backend logs for OPTIONS requests
- Verify frontend is using `http://localhost:3001` (not 3000)

### Debug Mode

Enable detailed logging:

**Backend:**
\`\`\`javascript
// In backend/src/server.js
console.log('[v0] Request:', req.method, req.path);
console.log('[v0] Body:', req.body);
\`\`\`

**Frontend:**
\`\`\`javascript
// Already added in components
console.log('[v0] API Response:', response);
\`\`\`

### Checking Logs

**Backend Logs:**
\`\`\`bash
cd backend
npm start

# Watch for errors and transaction processing logs

\`\`\`

**Database Logs:**
\`\`\`bash
psql -U postgres -d mpesa_guardian

-- Check transactions
SELECT COUNT(\*) FROM transactions;

-- Check fraud scores
SELECT \* FROM fraud_scores ORDER BY created_at DESC LIMIT 10;

-- Check businesses
SELECT \* FROM businesses;
\`\`\`

**ngrok Logs:**

- Visit http://127.0.0.1:4040
- View all HTTP requests and responses
- Useful for debugging M-Pesa callbacks

---

## Demo Script (5-Minute Presentation)

### 1. Introduction (30 seconds)

"M-Pesa Guardian is a fintech solution that helps SME business owners detect fraud in real-time using AI-powered analysis of M-Pesa transactions."

### 2. User Registration (1 minute)

- Show landing page
- Register new user
- Complete business setup
- Explain the onboarding flow

### 3. Dashboard Overview (1 minute)

- Show empty dashboard
- Explain key metrics
- Point out fraud alerts section
- Highlight recent transactions

### 4. Create Test Transactions (2 minutes)

- Go to Test Transaction page
- Create normal transaction (1,000 KSh)
  - Show it appears in dashboard with low fraud score
- Create suspicious transaction (75,000 KSh, round amount)
  - Show high fraud score and alert
- Create rapid transactions (5 in a row)
  - Show critical fraud score

### 5. Fraud Detection Demo (1 minute)

- Go to Fraud Detection page
- Filter by high-risk transactions
- Show detailed risk factors
- Explain the 6 fraud patterns

### 6. STK Push Demo (30 seconds)

- Initiate STK Push
- Show it would send prompt to customer's phone
- Explain real-world use case

### 7. Closing

"M-Pesa Guardian provides SME owners with enterprise-level fraud detection, helping them protect their revenue and identify suspicious patterns before they become problems."

---

## Production Deployment Checklist

Before deploying to production:

- [ ] Change `JWT_SECRET` to a strong random key
- [ ] Update M-Pesa credentials to production keys
- [ ] Replace ngrok URL with your actual domain
- [ ] Set `NODE_ENV=production`
- [ ] Enable HTTPS on backend
- [ ] Set up proper PostgreSQL with backups
- [ ] Configure rate limiting on API endpoints
- [ ] Set up monitoring (e.g., Sentry, LogRocket)
- [ ] Add email notifications for critical fraud alerts
- [ ] Implement proper user roles and permissions
- [ ] Add audit logging for all transactions
- [ ] Set up automated database backups

---

## Additional Resources

- [Safaricom Daraja API Documentation](https://developer.safaricom.co.ke/docs)
- [M-Pesa API Reference](https://developer.safaricom.co.ke/apis-explorer)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)

---

## Support

For issues or questions:

1. Check the [Troubleshooting](#troubleshooting) section
2. Review backend logs for errors
3. Verify database connections
4. Test API endpoints with curl/Postman
5. Check ngrok tunnel for callback issues

---

**Version:** 1.0.0  
**Last Updated:** November 2024  
**Author:** Emmanuel Ambundo
