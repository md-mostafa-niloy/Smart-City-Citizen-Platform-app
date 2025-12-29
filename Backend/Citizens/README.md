# Citizens Service API Documentation

## Base URL
```
http://localhost:{PORT}/Citizen
```

## Authentication
Most endpoints require authentication via JWT token. The token should be sent in either:
- Cookie named 'token'
- Authorization header: `Bearer <token>`

## API Endpoints

### 1. Register Citizen
Register a new citizen account.

```
POST /register
```

#### Request Body
```json
{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "+1-234-567-8900",         // optional
    "dateOfBirth": "1990-01-01",        // optional
    "address": {                        // optional
        "street": "123 Main St",
        "city": "New York",
        "state": "NY",
        "zipCode": "10001"
    }
}
```

#### Validation Rules
- name: minimum 3 characters
- email: valid email format
- password: minimum 6 characters
- phone: valid phone number format (if provided)
- dateOfBirth: valid ISO date format (if provided)
- address: all fields must be strings (if provided)

#### Success Response
```json
{
    "Citizen": {
        "_id": "65f4a3b2c1d0a2e3b4f5c6d7",
        "name": "John Doe",
        "email": "john@example.com",
        "phone": "+1-234-567-8900",
        "dateOfBirth": "1990-01-01T00:00:00.000Z",
        "address": {
            "street": "123 Main St",
            "city": "New York",
            "state": "NY",
            "zipCode": "10001"
        },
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
    "message": "Citizen is already registered"
}
```

### 2. Login
Authenticate a citizen and get access token.

```
POST /login
```

#### Request Body
```json
{
    "email": "john@example.com",
    "password": "password123"
}
```

#### Validation Rules
- email: valid email format
- password: minimum 6 characters

#### Success Response
```json
{
    "_id": "65f4a3b2c1d0a2e3b4f5c6d7",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1-234-567-8900",
    "dateOfBirth": "1990-01-01T00:00:00.000Z",
    "address": {
        "street": "123 Main St",
        "city": "New York",
        "state": "NY",
        "zipCode": "10001"
    },
    "createdAt": "2024-03-15T10:30:00.000Z",
    "updatedAt": "2024-03-15T10:30:00.000Z"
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

// Invalid Credentials
{
    "message": "email or password is wrong"
}
```

### 3. Get Profile
Get the profile of the currently authenticated citizen.

```
GET /profile
```

#### Headers Required
```
Authorization: Bearer <token>
```
or
```
Cookie: token=<token>
```

#### Success Response
```json
{
    "_id": "65f4a3b2c1d0a2e3b4f5c6d7",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1-234-567-8900",
    "dateOfBirth": "1990-01-01T00:00:00.000Z",
    "address": {
        "street": "123 Main St",
        "city": "New York",
        "state": "NY",
        "zipCode": "10001"
    },
    "createdAt": "2024-03-15T10:30:00.000Z",
    "updatedAt": "2024-03-15T10:30:00.000Z"
}
```

#### Error Response
```json
{
    "message": "Unauthorized"
}
```

### 4. Logout
Logout the currently authenticated citizen.

```
GET /logout
```

#### Headers Required
```
Authorization: Bearer <token>
```
or
```
Cookie: token=<token>
```

#### Success Response
```json
{
    "message": "logout"
}
```

#### Error Response
```json
{
    "message": "Unauthorized"
}
```

## Security Features

1. Password Hashing
   - Passwords are hashed using bcrypt before storage

2. JWT Authentication
   - Tokens expire after 24 hours
   - Tokens are stored in HTTP-only cookies

3. Cookie Security
   - httpOnly: true
   - secure: true
   - sameSite: strict

4. Token Blacklisting
   - Logged out tokens are blacklisted to prevent reuse

## Error Handling

All endpoints return appropriate HTTP status codes:
- 200: Success
- 201: Created
- 400: Bad Request / Validation Error
- 401: Unauthorized
- 500: Server Error

## Development Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
Create a `.env` file with:
```env
PORT=PORT
JWT_SECRET=your_secret_key
MONGODB_URI=your_mongodb_uri
```

3. Start the server:
```bash
npm start
```

## Testing the API

You can test the API using tools like Postman or curl. Here's a curl example for registration:

```bash
curl -X POST http://localhost:5000/Citizen/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "+1-234-567-8900",
    "dateOfBirth": "1990-01-01",
    "address": {
        "street": "123 Main St",
        "city": "New York",
        "state": "NY",
        "zipCode": "10001"
    }
}'
``` 