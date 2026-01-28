# Startup Benefits Platform

A full-stack platform that connects early-stage startups with exclusive SaaS deals and partnerships. Built with **Next.js** (frontend) and **Node.js/Express/MongoDB** (backend).

![Platform Overview](https://img.shields.io/badge/status-development-blue) ![Node.js](https://img.shields.io/badge/Node.js-18+-green) ![Next.js](https://img.shields.io/badge/Next.js-14+-black) ![MongoDB](https://img.shields.io/badge/MongoDB-7+-green)

## 🎯 Overview

This platform allows startup founders, early-stage teams, and indie hackers to discover and claim exclusive deals on premium SaaS tools. Features include:

- **Public Deals**: Available to all registered users
- **Verified Deals**: Restricted to verified startup accounts
- **Deal Claiming**: Track claim status (pending, approved, rejected)
- **Premium UI**: 3D animations, glassmorphism, and smooth transitions

---

## 📁 Project Structure

```
Assignment/
├── backend/                 # Node.js + Express API
│   ├── controllers/         # Route handlers
│   ├── middleware/          # Auth & error handling
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API routes
│   ├── utils/              # Seed scripts
│   └── server.js           # Entry point
│
├── frontend/               # Next.js App Router
│   └── src/
│       ├── app/            # Pages and layouts
│       ├── components/     # Reusable components
│       ├── contexts/       # Auth context
│       └── lib/            # API client & types
│
└── README.md
```

---

## 🔄 Application Flow

### End-to-End User Journey

```mermaid
flowchart TB
    A[Landing Page] --> B{Has Account?}
    B -->|No| C[Register]
    B -->|Yes| D[Login]
    C --> E[Dashboard]
    D --> E
    E --> F[Browse Deals]
    F --> G[Deal Details]
    G --> H{Can Claim?}
    H -->|Public Deal| I[Claim Deal]
    H -->|Verified & Unverified User| J[Access Denied]
    H -->|Verified & Verified User| I
    I --> K[Claim Submitted]
    K --> L[View in Dashboard]
```

### Request-Response Flow

1. **User Registration/Login** → Backend validates → Returns JWT token
2. **Browse Deals** → Frontend fetches `/api/deals` → Displays with filters
3. **Claim Deal** → POST `/api/claims` with JWT → Backend validates eligibility → Creates claim
4. **Dashboard** → GET `/api/claims/user` → Shows all user claims with status

---

## 🔐 Authentication Strategy

### JWT-Based Authentication

```mermaid
sequenceDiagram
    participant Client
    participant Frontend
    participant Backend
    participant MongoDB

    Client->>Frontend: Login Form Submit
    Frontend->>Backend: POST /api/auth/login
    Backend->>MongoDB: Find User, Verify Password
    MongoDB-->>Backend: User Data
    Backend-->>Frontend: JWT Token + User Info
    Frontend->>Frontend: Store Token in Cookie
    
    Note over Frontend,Backend: Subsequent Requests
    
    Frontend->>Backend: Request + Bearer Token
    Backend->>Backend: Verify JWT
    Backend-->>Frontend: Protected Data
```

### Implementation Details

| Aspect | Implementation |
|--------|---------------|
| Token Storage | httpOnly cookies (secure in production) |
| Token Expiry | 7 days |
| Password Hashing | bcrypt with salt rounds = 10 |
| Protected Routes | `protect` middleware checks JWT |
| Verification | `isVerified` boolean on User model |

### Frontend Protection

- `AuthContext` manages user state
- Dashboard redirects unauthenticated users
- API client includes token in all requests

---

## 📥 Deal Claiming Flow

### Internal Process

```mermaid
flowchart LR
    A[User Clicks Claim] --> B{Authenticated?}
    B -->|No| C[Redirect to Login]
    B -->|Yes| D{Deal Access Level?}
    D -->|Public| E[Create Claim]
    D -->|Verified| F{User Verified?}
    F -->|No| G[Show Error: Verification Required]
    F -->|Yes| E
    E --> H{Already Claimed?}
    H -->|Yes| I[Return Existing Claim]
    H -->|No| J[Create New Claim with 'pending' status]
    J --> K[Increment Deal Claim Count]
    K --> L[Return Success with Claim Data]
```

### Claim Status Lifecycle

1. **Pending** - Initial state when claimed
2. **Approved** - Admin approves the claim
3. **Rejected** - Admin rejects the claim

### Database Constraints

- Compound index on `(user, deal)` prevents duplicate claims
- Claim includes timestamps for audit trail

---

## 🔗 Frontend-Backend Interaction

### API Client Configuration

```typescript
// lib/api.ts
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  withCredentials: true, // Include cookies
});

// Request interceptor adds JWT
api.interceptors.request.use((config) => {
  const token = Cookies.get('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

### API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/register` | ❌ | Create new user |
| POST | `/auth/login` | ❌ | Login, get JWT |
| GET | `/auth/me` | ✅ | Get current user |
| GET | `/deals` | ❌ | List all deals |
| GET | `/deals/:id` | ❌ | Get single deal |
| GET | `/deals/featured` | ❌ | Get featured deals |
| POST | `/claims` | ✅ | Claim a deal |
| GET | `/claims/user` | ✅ | Get user's claims |
| GET | `/claims/check/:dealId` | ✅ | Check if claimed |

---

## ⚠️ Known Limitations

1. **No Admin Panel** - Deals must be seeded via script
2. **Manual Verification** - No automated startup verification
3. **No Email Notifications** - Users must check dashboard manually
4. **No Password Reset** - Users cannot recover forgotten passwords
5. **No Pagination UI** - All deals load at once (OK for <100 deals)
6. **No Rate Limiting** - API vulnerable to abuse
7. **Single Status Updates** - Claims can't be commented on
8. **No Deal Expiration Handling** - Expired deals still show

---

## 🚀 Production Improvements

### High Priority

1. **Email Verification Flow** - Verify user email before allowing claims
2. **Admin Dashboard** - CRUD operations for deals and claims
3. **Rate Limiting** - Prevent API abuse (express-rate-limit)
4. **Security Headers** - helmet.js for security
5. **Password Reset** - Email-based password recovery

### Medium Priority

1. **Caching** - Redis for deal listings
2. **File Uploads** - User avatars, company logos
3. **Pagination** - For large deal catalogs
4. **Search Improvements** - Elasticsearch for better search
5. **Analytics** - Track deal views and claim rates

### Nice to Have

1. **OAuth Login** - Google, GitHub SSO
2. **Notification System** - In-app and email notifications
3. **Deal Recommendations** - Based on user profile
4. **Partner Portal** - Self-service deal management
5. **Mobile App** - React Native version

---

## 🎨 UI & Performance

### Design System

- **Colors**: Dark theme with purple/indigo gradients
- **Typography**: Inter font family
- **Effects**: Glassmorphism, 3D tilt, magnetic buttons
- **Animations**: Framer Motion + GSAP for scroll effects

### Performance Optimizations

- Dynamic imports for 3D components (no SSR)
- Image optimization via Next.js
- Debounced search input
- Client-side filtering for instant feedback
- Skeleton loading states

### Accessibility

- Semantic HTML structure
- Focus states on interactive elements
- Reduced motion support
- Color contrast compliance

---

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18+
- MongoDB 7+ (local or Atlas)
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm run seed    # Seed initial deals
npm run dev     # Start on port 5000
```

### Frontend Setup

```bash
cd frontend
npm install
# Create .env.local with:
# NEXT_PUBLIC_API_URL=http://localhost:5000/api
npm run dev     # Start on port 3000
```

### Environment Variables

**Backend (.env)**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/startup-benefits
JWT_SECRET=your-secret-key
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000
```

**Frontend (.env.local)**
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

