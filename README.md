# M-Pesa Guardian

M-Pesa Guardian is a fintech solution that receives M-Pesa payments in real time through the Daraja API, analyzes the transactions with an AI-powered fraud detection engine, and displays intelligence dashboards for SME business owners.

## Features

- **Real-time Payment Processing**: Receive and process M-Pesa payments instantly
- **AI-Powered Fraud Detection**: Lightweight machine learning model detects suspicious transactions
- **Risk Scoring**: Automatic risk assessment with low/medium/high/critical levels
- **Intelligence Dashboard**: Beautiful, responsive dashboard with real-time analytics
- **Transaction Monitoring**: Track all payments with detailed information
- **Fraud Alerts**: Get notified of high-risk transactions immediately
- **Customer Analytics**: Understand your customer base and transaction patterns

## Architecture

### Backend (Express.js + PostgreSQL)
- RESTful API with Express.js
- PostgreSQL database for transaction storage
- M-Pesa Daraja API integration
- Lightweight fraud detection engine
- Real-time transaction analysis

### Frontend (Next.js + Tailwind CSS)
- Modern dashboard with Next.js 16
- Responsive design with Tailwind CSS v4
- Real-time data visualization with Recharts
- Component library with shadcn/ui

## Project Structure

\`\`\`
mpesa-guardian/
├── backend/                 # Express.js backend
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   └── server.js       # Entry point
│   ├── package.json
│   └── .env.example
│
├── scripts/                # Database SQL scripts
│   ├── 001_create_tables.sql
│   ├── 002_seed_fraud_patterns.sql
│   └── 003_seed_demo_data.sql
│
├── app/                    # Next.js frontend
│   ├── dashboard/          # Dashboard pages
│   ├── login/             # Authentication
│   └── page.tsx           # Landing page
│
└── components/            # React components
    └── dashboard/         # Dashboard components
\`\`\`

## Getting Started

### Prerequisites

- Node.js 18+ installed
- PostgreSQL 14+ installed
- M-Pesa Daraja API credentials (get from https://developer.safaricom.co.ke/)

### Backend Setup

1. **Navigate to backend directory**:
   \`\`\`bash
   cd backend
   \`\`\`

2. **Install dependencies**:
   \`\`\`bash
   npm install
   \`\`\`

3. **Configure environment**:
   \`\`\`bash
   cp .env.example .env
   # Edit .env with your credentials
   \`\`\`

4. **Setup database**:
   - Create a PostgreSQL database
   - Run the SQL scripts in the `scripts/` folder:
     \`\`\`bash
     psql -U your_user -d your_database -f ../scripts/001_create_tables.sql
     psql -U your_user -d your_database -f ../scripts/002_seed_fraud_patterns.sql
     psql -U your_user -d your_database -f ../scripts/003_seed_demo_data.sql
     \`\`\`

5. **Start the backend**:
   \`\`\`bash
   npm run dev
   \`\`\`

The API will be available at `http://localhost:3001`

### Frontend Setup

1. **Install dependencies** (from project root):
   \`\`\`bash
   npm install
   \`\`\`

2. **Start the development server**:
   \`\`\`bash
   npm run dev
   \`\`\`

The dashboard will be available at `http://localhost:3000`

### M-Pesa Integration

See [backend/MPESA_SETUP.md](backend/MPESA_SETUP.md) for detailed M-Pesa Daraja API setup instructions.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Transactions
- `GET /api/transactions` - Get all transactions
- `GET /api/transactions/:id` - Get single transaction
- `GET /api/transactions/search` - Search transactions

### Fraud Detection
- `GET /api/fraud/flagged` - Get flagged transactions
- `POST /api/fraud/review/:id` - Review fraud alert
- `GET /api/fraud/stats` - Get fraud statistics

### Dashboard
- `GET /api/dashboard/overview` - Get dashboard overview
- `GET /api/dashboard/recent` - Get recent transactions
- `GET /api/dashboard/top-customers` - Get top customers

### M-Pesa Integration
- `POST /api/mpesa/callback` - M-Pesa C2B callback
- `POST /api/mpesa/validation` - M-Pesa validation
- `POST /api/mpesa/stk-push` - Initiate STK push
- `POST /api/mpesa/simulate` - Simulate payment (sandbox)

## Fraud Detection

The fraud detection engine uses multiple patterns to identify suspicious transactions:

1. **Unusual Amount** - Transactions that deviate significantly from average
2. **Unusual Time** - Transactions at odd hours (11 PM - 5 AM)
3. **Rapid Succession** - Multiple transactions in short time window
4. **New Customer Large Amount** - First-time customer with large payment
5. **Round Number Pattern** - Multiple round number transactions
6. **Geographic Anomaly** - Suspicious phone number patterns

Each transaction receives a fraud score (0-1) and risk level (low/medium/high/critical).

## Demo Credentials

- **Email**: demo@mpesaguardian.com
- **Password**: (Set during registration)
- **Business**: Demo Electronics Shop
- **Paybill**: 174379

## Technology Stack

- **Backend**: Node.js, Express.js, PostgreSQL
- **Frontend**: Next.js 16, React 19, Tailwind CSS v4
- **Charts**: Recharts
- **UI Components**: shadcn/ui
- **API Integration**: M-Pesa Daraja API

## Environment Variables

### Backend (.env)
\`\`\`env
PORT=3001
DATABASE_URL=postgresql://user:password@localhost:5432/mpesa_guardian
JWT_SECRET=your-secret-key
MPESA_CONSUMER_KEY=your-key
MPESA_CONSUMER_SECRET=your-secret
MPESA_SHORTCODE=174379
MPESA_PASSKEY=your-passkey
MPESA_CALLBACK_URL=https://your-domain.com/api/mpesa/callback
MPESA_VALIDATION_URL=https://your-domain.com/api/mpesa/validation
\`\`\`

## Deployment

### Backend
- Deploy to any Node.js hosting (Heroku, Railway, Render)
- Ensure PostgreSQL database is accessible
- Set environment variables
- Register production callback URLs with M-Pesa

### Frontend
- Deploy to Vercel (recommended for Next.js)
- Set API URL environment variable
- Configure domain in Vercel settings

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for your own purposes.

## Support

For issues and questions:
- Check the documentation
- Review backend logs
- Test with M-Pesa sandbox first
- Contact M-Pesa support for API issues

## Acknowledgments

- Safaricom for M-Pesa Daraja API
- shadcn for beautiful UI components
- Vercel for Next.js framework
# mpesa_guardian_fstack
