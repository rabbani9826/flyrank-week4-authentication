# Week 4 – Firebase Authentication Backend

A Node.js and Express.js backend application implementing Firebase Authentication, login, JWT token verification, and protected API routes.

## Project Overview

This project was developed as part of the FlyRank Backend Internship – Week 4 assignment.

The application demonstrates secure user authentication using Firebase Admin SDK and middleware-based authorization to protect API endpoints.

## Technologies Used

- Node.js
- Express.js
- Firebase Authentication
- Firebase Admin SDK
- JWT (JSON Web Tokens)
- JavaScript
- Thunder Client
- Git & GitHub

## Features

- User authentication
- Firebase Admin SDK integration
- Login API
- JWT ID token generation
- Token verification middleware
- Protected profile endpoint
- Unauthorized request handling
- Environment variable configuration

## Project Structure

```text
flyrank-week4-authentication/
│
├── src/
│   ├── config/
│   │   ├── firebase.js
│   │   └── supabase.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── routes/
│   │   └── authRoutes.js
│   │
│   └── server.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/rabbani9826/flyrank-week4-authentication.git
```

### 2. Navigate to the Project

```bash
cd flyrank-week4-authentication
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file and configure the required Firebase credentials and application settings.

**Important:** Never upload Firebase service account credentials or secret environment variables to GitHub.

### 5. Start the Server

```bash
node src/server.js
```

Server runs at:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | User login |
| GET | `/api/auth/profile` | Access protected profile |

## API Testing

All endpoints were tested using Thunder Client in Visual Studio Code.

### 1. Login API

**Request:**

`POST /api/auth/login`

Sample JSON:

```json
{
  "email": "shortpass@example.com",
  "password": "StrongPass123"
}
```

**Expected Result:** `200 OK`

Returns successful login information and a Firebase ID token.

### 2. Protected Profile API

**Request:**

`GET /api/auth/profile`

**Authorization:**

Bearer Token

Pass the Firebase ID token received from the login response.

**Expected Result:** `200 OK`

Returns the authenticated user's UID and email.

### 3. Unauthorized Access Test

Send a request to the protected profile endpoint without an authentication token.

**Expected Result:** `401 Unauthorized`

### 4. Invalid Login Test

Submit incorrect login credentials.

**Expected Result:** `401 Unauthorized`

## Security Implementation

- Firebase Admin SDK verifies authentication tokens.
- Authentication middleware protects private routes.
- Unauthorized requests are rejected.
- Sensitive credentials are stored in environment variables.
- `.gitignore` prevents sensitive files from being committed.

## Project Repository

GitHub: https://github.com/rabbani9826/flyrank-week4-authentication

## Internship

**Program:** FlyRank Backend Internship

**Assignment:** Week 4 – Authentication

**Developer:** Shaik Rabbani

---

*This project demonstrates practical implementation of Firebase-based authentication, token verification, and protected backend API development.*