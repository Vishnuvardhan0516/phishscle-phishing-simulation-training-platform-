# 🎣 PhishScale - Phishing Simulation & Training Platform

> A sophisticated phishing simulation platform that allows System Administrators to launch safe, simulated attacks against their own workforce for security awareness training.

![Node.js](https://img.shields.io/badge/Node.js-18+-green) ![React](https://img.shields.io/badge/React-18-blue) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15+-purple) ![License](https://img.shields.io/badge/License-MIT-orange)

## 📋 Features

### Campaign & Target Management
- **CSV Import** - Bulk import employee lists (First Name, Last Name, Email, Department, Position)
- **Target Groups** - Organize employees by department, team, or custom groupings
- **Organization Scoping** - Multi-tenant architecture with organization isolation

### Email Engine
- **Template Library** - Built-in phishing pretexts (Password Expiry, HR Policy, FedEx Delivery, Microsoft 365 Alert, Google Drive Share)
- **Dynamic Interpolation** - `{{first_name}}`, `{{last_name}}`, `{{organization_name}}` and more
- **SendGrid Integration** - Production email delivery via SendGrid API
- **Test Mode** - Send simulated emails without external services (logs to console)

### Tracking & Landing Pages
- **Open Tracking** - Transparent 1x1 pixel embedded in emails
- **Click Tracking** - All links rewritten to track through the server
- **Microsoft 365 Clone** - Convincing fake login page for credential capture simulation
- **Submission Detection** - Records that data was submitted (**never stores actual credentials**)
- **Educational Page** - "You've Been Phished" page explaining the 3 red flags

### Analytics & Reporting
- **Real-Time Dashboard** - Campaign stats update as events occur
- **Department Breakdown** - Identify which teams need more training
- **Response Funnel** - Visualize the Sent → Opened → Clicked → Compromised pipeline
- **Risk Assessment** - Automatic risk level classification per department
- **Campaign Comparison** - Compare effectiveness across campaigns

---

## 🔒 Security & Data Handling

> [!IMPORTANT]
> ### Data Entered in Fake Login Forms
> 
> **PhishScale NEVER stores, logs, or transmits actual passwords or credentials** entered into simulation landing pages.
> 
> When a user submits data on a fake login page:
> 1. The form submission triggers a tracking event
> 2. Only a boolean flag `data_submitted: true` is recorded in the database
> 3. The actual form field values are **immediately discarded** — they are never sent to the server
> 4. The user is redirected to the educational page
> 
> The fake login page JavaScript explicitly avoids sending any credential data to the API. Only the tracking ID is transmitted to record the submission event.

### Additional Security Measures
- All tracking IDs are UUID v4 (cryptographically random, non-predictable)
- JWT-based authentication with bcrypt password hashing (12 rounds)
- Organization-scoped data access (users can only see their org's data)
- No-cache headers on tracking pixels to prevent false positive opens
- CORS protection and Helmet security headers

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+
- **PostgreSQL** 15+ (running locally or remote)
- **npm** or **yarn**

### 1. Clone & Install

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Configure Environment

```bash
# In /server, copy the example env file
cp .env.example .env

# Edit .env with your PostgreSQL connection string
# DATABASE_URL="postgresql://user:password@localhost:5432/phishscale"
```

### 3. Setup Database

```bash
cd server

# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push

# (Optional) Seed with demo data
npm run seed
```

### 4. Run the Application

```bash
# Terminal 1: Start the API server
cd server
npm run dev

# Terminal 2: Start the React frontend
cd client
npm run dev
```

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **Demo Login**: `admin@acme.com` / `admin123` (after seeding)

### 5. (Optional) SendGrid Setup

For sending actual emails, add your SendGrid API key to `.env`:

```env
SENDGRID_API_KEY="SG.your-api-key-here"
SENDGRID_FROM_EMAIL="security@yourdomain.com"
SENDGRID_FROM_NAME="IT Security"
```

Without SendGrid configured, the platform operates in **Test Mode** automatically — all emails are logged to the server console.

---

## 🏗 Architecture

```
phishscale/
├── client/                 # React 18 + Vite Frontend
│   ├── src/
│   │   ├── components/     # Layout, reusable UI components
│   │   ├── context/        # Auth context with JWT management
│   │   ├── pages/          # Dashboard, Targets, Templates, Campaigns, Analytics
│   │   ├── services/       # API client singleton
│   │   └── index.css       # Design system (dark cybersecurity theme)
│   └── vite.config.js      # Dev server with API proxy
│
├── server/                 # Express.js Backend
│   ├── prisma/
│   │   ├── schema.prisma   # Database schema (7 models)
│   │   └── seed.js         # Demo data seeder
│   ├── src/
│   │   ├── routes/         # Auth, Targets, Templates, Campaigns, Tracking, Analytics
│   │   ├── middleware/      # JWT authentication middleware
│   │   ├── services/       # Email engine, template interpolation
│   │   └── landing-pages/  # Microsoft 365 clone, educational page
│   └── .env                # Environment configuration
│
└── README.md
```

### Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend | React 18, Vite, React Router, Chart.js, Lucide Icons |
| Styling | Vanilla CSS (dark cybersecurity theme) |
| Backend | Express.js 5, Node.js |
| Database | PostgreSQL + Prisma ORM |
| Auth | JWT + bcrypt |
| Email | SendGrid (optional, Test Mode available) |
| CSV Parsing | csv-parse |

---

## 📊 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/auth/register` | ❌ | Register + create organization |
| `POST` | `/api/auth/login` | ❌ | Login, returns JWT |
| `GET` | `/api/auth/me` | ✅ | Get current user |
| `GET` | `/api/targets/groups` | ✅ | List target groups |
| `POST` | `/api/targets/groups` | ✅ | Create target group |
| `POST` | `/api/targets/groups/:id/import` | ✅ | CSV import |
| `GET` | `/api/templates` | ✅ | List templates |
| `POST` | `/api/templates/:id/preview` | ✅ | Preview with sample data |
| `POST` | `/api/campaigns` | ✅ | Create campaign |
| `POST` | `/api/campaigns/:id/launch` | ✅ | Launch campaign |
| `POST` | `/api/campaigns/:id/test` | ✅ | Send test email to self |
| `GET` | `/api/track/open/:id` | ❌ | Open tracking pixel |
| `GET` | `/api/track/click/:id` | ❌ | Click tracking + redirect |
| `POST` | `/api/track/submit/:id` | ❌ | Form submission event |
| `GET` | `/api/analytics/overview` | ✅ | Organization stats |
| `GET` | `/api/analytics/departments` | ✅ | Department breakdown |

---

## 📝 License

MIT License - See [LICENSE](LICENSE) for details.

---

<p align="center">
  Built with ❤️ for cybersecurity awareness training
</p>
