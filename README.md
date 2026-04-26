# VerifyX — Email-Based Authentication System

A full-stack mini project built to understand the complete flow of **email-based double verification authentication** — from signup to OTP verification to protected dashboard access.

---

## What This Project Does

VerifyX implements a production-style authentication system where a user must verify their email via a One-Time Password (OTP) before they can log in. It's designed as a learning project to deeply understand how real-world auth flows work under the hood.

**Full flow:**
1. User fills out the signup form (name, email, password)
2. Server hashes the password with **bcrypt** and sends an OTP to the email
3. User enters the 6-digit OTP on the verification page
4. On success, the user is redirected to the login page
5. User logs in — server issues a **JWT stored in an HTTP-only cookie**
6. User lands on the protected dashboard
7. User can log out, which clears the JWT cookie

---

## Tech Stack

### Frontend
- **React** — component-based UI
- **React Router DOM** — client-side routing
- **Framer Motion** — page animations
- **Tailwind CSS** — utility-first styling
- **Lucide React** — icons

### Backend
- **Node.js + Express** — REST API
- **bcrypt** — password hashing
- **JWT (jsonwebtoken)** — session tokens via HTTP-only cookies
- **Nodemailer** — email delivery for OTP

---

## Auth Flow Diagram

```
[Signup Form]
     │
     ▼
[Server hashes password with bcrypt]
     │
     ▼
[OTP generated & emailed to user]
     │
     ▼
[User enters OTP on /otp page]
     │
     ├── OTP expired? → Show error, allow resend
     │
     └── OTP valid? → Redirect to /signin
                           │
                           ▼
                    [User logs in]
                           │
                           ▼
                 [JWT set as HTTP-only cookie]
                           │
                           ▼
                  [/dashboard — protected]
                           │
                           ▼
                    [Logout → clear cookie]
```

---

## Key Concepts Learned

| Concept | What I Implemented |
|---|---|
| Password security | bcrypt hashing with salt rounds |
| Email delivery | Nodemailer with OTP generation |
| OTP expiry | Time-based expiry logic on the server |
| Stateless auth | JWT tokens — no server-side sessions |
| Cookie security | HTTP-only cookies to prevent XSS theft |
| Protected routes | Middleware to verify JWT before serving dashboard |
| Frontend routing | React Router with redirect flows |

---

## Project Structure

```
verifyX/
├── client/                  # React frontend
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx         # Landing page with Sign In / Sign Up
│   │   │   ├── Signup.jsx       # Signup form
│   │   │   ├── Otp.jsx          # 6-digit OTP input
│   │   │   ├── Signin.jsx       # Login form
│   │   │   └── Dashboard.jsx    # Protected dashboard
│   │   ├── api/
│   │   │   └── api.js           # Axios instance
│   │   └── App.jsx              # Route definitions
│
├── server/                  # Express backend
│   ├── routes/
│   │   └── auth.js          # /signup /signin /logout /verify-otp
│   ├── middleware/
│   │   └── verifyToken.js   # JWT auth middleware
│   ├── utils/
│   │   └── sendOtp.js       # Nodemailer OTP emailer
│   └── index.js             # Entry point
```

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/your-username/verifyX.git
cd verifyX
```

### 2. Setup the server

```bash
cd server
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
OTP_EXPIRY_MINUTES=5
```

```bash
npm run dev
```

### 3. Setup the client

```bash
cd client
npm install
npm run dev
```

---

## Security Highlights

- Passwords are **never stored in plain text** — bcrypt hashes them before saving
- JWTs are stored in **HTTP-only cookies**, not localStorage — preventing XSS attacks
- OTPs have a **time-based expiry** — expired codes are rejected server-side
- The dashboard route is **protected by middleware** — direct URL access without a valid JWT is blocked

---

## Why I Built This

Before using authentication libraries like Passport.js or Auth0 in larger projects, I wanted to understand exactly what happens at each step of email-based auth. This project gave me hands-on experience with every layer: hashing, token generation, email delivery, cookie security, and protected routing.

---

## Future Improvements

- [ ] Add resend OTP with rate limiting
- [ ] Add `/me` route to fetch real user data for the dashboard
- [ ] Add refresh token rotation
- [ ] Add Google OAuth as an alternative login method
- [ ] Deploy to Railway / Render + Vercel

---

## License

MIT
