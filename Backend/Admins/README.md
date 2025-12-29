# Admin Service API Documentation

## Project Structure
```
Admins/
├── app.js              # Main application setup and middleware configuration
├── server.js           # Server initialization
├── .env               # Environment variables
├── package.json       # Project dependencies and scripts
├── db/                # Database configuration and connection
├── middlewares/       # Custom middleware functions
├── services/          # Business logic and service layer
├── controllers/       # Request handlers and route controllers
├── routers/          # API route definitions
├── models/           # Data models and schemas
└── validators/       # Request validation rules
```

## Base URL
```
http://localhost:{PORT}/Admin
```

## Authentication
Most endpoints require authentication via JWT token. Admin tokens have elevated privileges. The token should be sent in either:
- Cookie named 'admin_token'
- Authorization header: `Bearer <token>`

## API Endpoints

### 1. Register Admin
Register a new admin account. This endpoint might require super-admin privileges.

```
POST /register
```

#### Request Body
```json
{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "admin123",
    "role": "officer",              // optional: default'officer'
    "phone": "+1-234-567-8900",     // optional
    "department": "IT",             // optional
}
```

#### Validation Rules
- name: minimum 3 characters
- email: valid email format
- password: minimum 6 characters
- role: must be one of ['admin', 'manager', 'supervisor']
- department: must be one of ["transport", "health", "sanitation", "electricity", "general"],
- phone: valid phone number format (if provided)
- permissions: array of valid permission strings

#### Success Response
```json
{
    "Admin": {
        "_id": "65f4a3b2c1d0a2e3b4f5c6d7",
        "name": "Admin User",
        "email": "admin@example.com",
        "role": "officer",
        "phone": "+1-234-567-8900",
        "department": "IT",
        "createdAt": "2024-03-15T10:30:00.000Z",
        "updatedAt": "2024-03-15T10:30:00.000Z"
    }
}
```

#### Error Responses
```json
// Validation Error
{
    "error": [
        {
            "msg": "Invalid email",
            "param": "email",
            "location": "body"
        }
    ]
}

// Already Registered
{
    "message": "Admin is already registered"
}

// Insufficient Privileges
{
    "message": "Insufficient privileges to create admin"
}
```

### 2. Admin Login
Authenticate an admin and get access token.

```
POST /login
```

#### Request Body
```json
{
    "email": "admin@example.com",
    "password": "admin123"
}
```

#### Success Response
```json
{
    "_id": "65f4a3b2c1d0a2e3b4f5c6d7",
    "name": "Admin User",
    "email": "admin@example.com",
    "role": "officer",
    "phone": "+1-234-567-8900",
    "department": "IT",
    "createdAt": "2024-03-15T10:30:00.000Z",
    "updatedAt": "2024-03-15T10:30:00.000Z"
}
```

### 3. Get Admin Profile
Get the profile of the currently authenticated admin.

```
GET /profile
```

#### Headers Required
```
Authorization: Bearer <token>
```
or
```
Cookie: admin_token=<token>
```

#### Success Response
```json
{
    "_id": "65f4a3b2c1d0a2e3b4f5c6d7",
    "name": "Admin User",
    "email": "admin@example.com",
    "role": "officer",
    "phone": "+1-234-567-8900",
    "department": "IT",
    "createdAt": "2024-03-15T10:30:00.000Z",
    "updatedAt": "2024-03-15T10:30:00.000Z"
}
```

### 4. Admin Logout
Logout the currently authenticated admin.

```
GET /logout
```

#### Success Response
```json
{
    "message": "logout successful"
}
```


## Security Features

1. Enhanced Password Requirements
   - Minimum 6 characters
   - Must contain uppercase, lowercase, number
   - Special character required

2. JWT Authentication
   - Admin tokens expire after 24 hours
   - Tokens are stored in HTTP-only cookies
   - Separate token secret for admin tokens

3. Cookie Security
   - httpOnly: true
   - secure: true
   - sameSite: strict

4. Token Blacklisting
   - Logged out tokens are blacklisted
   - Blacklist check on every request

5. Role-Based Access Control (RBAC)
   - Different permission levels
   - Action logging for admin operations

## Error Handling

All endpoints return appropriate HTTP status codes:
- 200: Success
- 201: Created
- 400: Bad Request / Validation Error
- 401: Unauthorized
- 403: Forbidden (Insufficient Privileges)
- 404: Not Found
- 500: Server Error

## Development Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
Create a `.env` file with:
```env
PORT=5000
ADMIN_JWT_SECRET=your_admin_secret_key
MONGODB_URI=your_mongodb_uri
```

3. Start the server:
```bash
npm start
```
