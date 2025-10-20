# Authentication API Documentation

## Base URL
```
http://localhost:8080/api/v1
```

## Table of Contents
- [Register](#register)
- [Login](#login)
- [Authentication Headers](#authentication-headers)
- [Error Codes](#error-codes)

---

## Register

Create a new user account (eater, chef, or admin).

### Endpoint
```
POST /auth/register
```

### Request Headers
```
Content-Type: application/json
```

### Request Body

| Field | Type | Required | Description | Validation |
|-------|------|----------|-------------|------------|
| `email` | string | Yes | User's email address | Valid email format |
| `phone` | string | No | User's phone number | Any format (e.g., "+27766567183") |
| `password` | string | Yes | User's password | Minimum 8 characters |
| `first_name` | string | Yes | User's first name | Non-empty string |
| `last_name` | string | Yes | User's last name | Non-empty string |
| `role` | string | Yes | User role | Must be: "eater", "chef", or "admin" |

### Request Example

```json
{
  "email": "chef@example.com",
  "phone": "+27766567183",
  "password": "SecurePass123!",
  "first_name": "John",
  "last_name": "Doe",
  "role": "chef"
}
```

### Success Response (201 Created)

```json
{
  "message": "Registration successful",
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiNjcxNGE4ZjJhYzIzZDQwMDAxMjM0NTY3Iiwicm9sZSI6ImNoZWYiLCJleHAiOjE3Mjk1MjM0MTUsImlhdCI6MTcyOTUyMjUxNX0.signature",
    "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiNjcxNGE4ZjJhYzIzZDQwMDAxMjM0NTY3Iiwicm9sZSI6IiIsImV4cCI6MTczMDEyNzMxNSwiaWF0IjoxNzI5NTIyNTE1fQ.signature",
    "user": {
      "id": "6714a8f2ac23d40001234567",
      "email": "chef@example.com",
      "phone": "+27766567183",
      "first_name": "John",
      "last_name": "Doe",
      "role": "chef",
      "profile_photo": null,
      "email_verified": false,
      "created_at": "2025-10-20T19:28:35Z"
    }
  }
}
```

### Response Fields

| Field | Type | Description |
|-------|------|-------------|
| `access_token` | string | JWT token for API authentication (expires in 15 minutes) |
| `refresh_token` | string | Token to refresh access token (expires in 7 days) |
| `user.id` | string | Unique user identifier |
| `user.email` | string | User's email address |
| `user.phone` | string \| null | User's phone number (if provided) |
| `user.first_name` | string | User's first name |
| `user.last_name` | string | User's last name |
| `user.role` | string | User role: "eater", "chef", or "admin" |
| `user.profile_photo` | string \| null | URL to profile photo (null initially) |
| `user.email_verified` | boolean | Email verification status (false initially) |
| `user.created_at` | string | ISO 8601 timestamp of account creation |

### Error Responses

#### 400 Bad Request - Invalid Input
```json
{
  "error": "Invalid request data",
  "details": "Key: 'RegisterRequest.Email' Error:Field validation for 'Email' failed on the 'email' tag"
}
```

**Common validation errors:**
- Missing required fields (email, password, first_name, last_name, role)
- Invalid email format
- Password too short (< 8 characters)
- Invalid role (not "eater", "chef", or "admin")

#### 409 Conflict - Email Already Registered
```json
{
  "error": "Email already registered"
}
```

#### 409 Conflict - Phone Already Registered
```json
{
  "error": "Phone number already registered"
}
```

#### 429 Too Many Requests - Rate Limit Exceeded
```json
{
  "error": "Rate limit exceeded"
}
```
**Note:** Auth endpoints are limited to 5 requests per 15 minutes per IP address.

#### 500 Internal Server Error
```json
{
  "error": "Failed to create user"
}
```

### cURL Example

```bash
curl -X POST http://localhost:8080/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "chef@example.com",
    "phone": "+27766567183",
    "password": "SecurePass123!",
    "first_name": "John",
    "last_name": "Doe",
    "role": "chef"
  }'
```

---

## Login

Authenticate an existing user with email/phone and password.

### Endpoint
```
POST /auth/login
```

### Request Headers
```
Content-Type: application/json
```

### Request Body

| Field | Type | Required | Description | Notes |
|-------|------|----------|-------------|-------|
| `email` | string | No* | User's email address | *Either email or phone required |
| `phone` | string | No* | User's phone number | *Either email or phone required |
| `password` | string | Yes | User's password | Minimum 8 characters |

**Note:** You must provide at least one of `email` or `phone`. You can provide both.

### Request Examples

**Login with Email:**
```json
{
  "email": "chef@example.com",
  "password": "SecurePass123!"
}
```

**Login with Phone:**
```json
{
  "phone": "+27766567183",
  "password": "SecurePass123!"
}
```

**Login with Both (either will match):**
```json
{
  "email": "chef@example.com",
  "phone": "+27766567183",
  "password": "SecurePass123!"
}
```

### Success Response (200 OK)

```json
{
  "message": "Login successful",
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiNjcxNGE4ZjJhYzIzZDQwMDAxMjM0NTY3Iiwicm9sZSI6ImNoZWYiLCJleHAiOjE3Mjk1MjM0MTUsImlhdCI6MTcyOTUyMjUxNX0.signature",
    "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiNjcxNGE4ZjJhYzIzZDQwMDAxMjM0NTY3Iiwicm9sZSI6IiIsImV4cCI6MTczMDEyNzMxNSwiaWF0IjoxNzI5NTIyNTE1fQ.signature",
    "user": {
      "id": "6714a8f2ac23d40001234567",
      "email": "chef@example.com",
      "phone": "+27766567183",
      "first_name": "John",
      "last_name": "Doe",
      "role": "chef",
      "profile_photo": null,
      "email_verified": false,
      "created_at": "2025-10-20T19:28:35Z"
    }
  }
}
```

### Response Fields

Same structure as registration response. See [Register Response Fields](#response-fields).

### Error Responses

#### 400 Bad Request - Missing Email/Phone
```json
{
  "error": "email or phone is required"
}
```

#### 400 Bad Request - Invalid Input
```json
{
  "error": "Invalid request data",
  "details": "Key: 'LoginRequest.Password' Error:Field validation for 'Password' failed on the 'required' tag"
}
```

#### 401 Unauthorized - Invalid Credentials
```json
{
  "error": "Invalid credentials"
}
```
**Note:** This response is returned for both "user not found" and "wrong password" to prevent user enumeration attacks. Don't reveal which field was incorrect.

#### 403 Forbidden - Account Suspended
```json
{
  "error": "Account suspended",
  "reason": "Policy violation"
}
```

#### 403 Forbidden - Account Inactive
```json
{
  "error": "Account inactive"
}
```

#### 429 Too Many Requests - Rate Limit Exceeded
```json
{
  "error": "Rate limit exceeded"
}
```
**Note:** Auth endpoints are limited to 5 requests per 15 minutes per IP address.

#### 500 Internal Server Error
```json
{
  "error": "Database error"
}
```

### cURL Examples

**Login with Email:**
```bash
curl -X POST http://localhost:8080/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "chef@example.com",
    "password": "SecurePass123!"
  }'
```

**Login with Phone:**
```bash
curl -X POST http://localhost:8080/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "+27766567183",
    "password": "SecurePass123!"
  }'
```

---

## Authentication Headers

After successful registration or login, use the `access_token` to authenticate API requests.

### Format
```
Authorization: Bearer <access_token>
```

### Example
```bash
curl -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
     http://localhost:8080/api/v1/protected-endpoint
```

### Token Expiry

| Token Type | Expiry | Purpose |
|------------|--------|---------|
| Access Token | 15 minutes | Authenticate API requests |
| Refresh Token | 7 days | Obtain new access tokens |

**Best Practice:**
- Store tokens securely (encrypted storage, secure keychain)
- When access token expires, use refresh token to get a new one
- If refresh token expires, user must log in again

### Invalid/Expired Token Response (401)
```json
{
  "error": "Invalid or expired token"
}
```

### Missing Token Response (401)
```json
{
  "error": "Missing or invalid authorization header"
}
```

---

## Error Codes

### HTTP Status Codes

| Code | Name | Description |
|------|------|-------------|
| 200 | OK | Request successful (login) |
| 201 | Created | Resource created successfully (register) |
| 400 | Bad Request | Invalid input data or validation error |
| 401 | Unauthorized | Invalid credentials or missing/invalid token |
| 403 | Forbidden | Valid credentials but account is suspended/inactive |
| 409 | Conflict | Resource already exists (duplicate email/phone) |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Server-side error |

### Rate Limiting

Auth endpoints have stricter rate limits to prevent brute force attacks:
- **Limit:** 5 requests per 15 minutes per IP address
- **Headers Included in Response:**
  - `X-RateLimit-Limit`: Maximum requests allowed
  - `X-RateLimit-Remaining`: Requests remaining
  - `X-RateLimit-Reset`: Unix timestamp when limit resets

**Example Rate Limit Headers:**
```
X-RateLimit-Limit: 5
X-RateLimit-Remaining: 3
X-RateLimit-Reset: 1729523415
```

---

## Integration Guide for Frontend

### 1. Registration Flow

```javascript
async function register(userData) {
  try {
    const response = await fetch('http://localhost:8080/api/v1/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: userData.email,
        phone: userData.phone,
        password: userData.password,
        first_name: userData.firstName,
        last_name: userData.lastName,
        role: userData.role, // 'eater', 'chef', or 'admin'
      }),
    });

    const data = await response.json();

    if (response.ok) {
      // Success - store tokens securely
      const { access_token, refresh_token, user } = data.data;
      // Store tokens (use secure storage)
      await secureStorage.setItem('access_token', access_token);
      await secureStorage.setItem('refresh_token', refresh_token);
      await secureStorage.setItem('user', JSON.stringify(user));
      return { success: true, user };
    } else {
      // Handle errors
      return { success: false, error: data.error, details: data.details };
    }
  } catch (error) {
    return { success: false, error: 'Network error' };
  }
}
```

### 2. Login Flow

```javascript
async function login(credentials) {
  try {
    const response = await fetch('http://localhost:8080/api/v1/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: credentials.email,     // Optional if phone provided
        phone: credentials.phone,     // Optional if email provided
        password: credentials.password,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      // Success - store tokens securely
      const { access_token, refresh_token, user } = data.data;
      await secureStorage.setItem('access_token', access_token);
      await secureStorage.setItem('refresh_token', refresh_token);
      await secureStorage.setItem('user', JSON.stringify(user));
      return { success: true, user };
    } else {
      // Handle errors
      if (response.status === 401) {
        return { success: false, error: 'Invalid email/phone or password' };
      } else if (response.status === 403) {
        return { success: false, error: data.error, reason: data.reason };
      }
      return { success: false, error: data.error };
    }
  } catch (error) {
    return { success: false, error: 'Network error' };
  }
}
```

### 3. Making Authenticated Requests

```javascript
async function makeAuthenticatedRequest(endpoint, options = {}) {
  const accessToken = await secureStorage.getItem('access_token');
  
  const response = await fetch(`http://localhost:8080/api/v1${endpoint}`, {
    ...options,
    headers: {
      ...options.headers,
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
  });

  if (response.status === 401) {
    // Token expired - refresh or redirect to login
    // TODO: Implement token refresh logic
    return { success: false, error: 'Session expired' };
  }

  const data = await response.json();
  return { success: response.ok, data };
}
```

### 4. Error Handling Best Practices

```javascript
function handleAuthError(error, statusCode) {
  switch (statusCode) {
    case 400:
      return 'Please check your input and try again';
    case 401:
      return 'Invalid email/phone or password';
    case 403:
      return error.reason 
        ? `Account suspended: ${error.reason}` 
        : 'Account is inactive';
    case 409:
      return error.includes('email') 
        ? 'This email is already registered' 
        : 'This phone number is already registered';
    case 429:
      return 'Too many attempts. Please try again in 15 minutes';
    case 500:
      return 'Server error. Please try again later';
    default:
      return 'An error occurred. Please try again';
  }
}
```

---

## Security Best Practices

### For Frontend Developers

1. **Never log or expose tokens** in console or error messages
2. **Use secure storage** for tokens (encrypted storage, secure keychain)
3. **Don't store tokens in localStorage** on web (use httpOnly cookies instead)
4. **Implement token refresh logic** before access token expires
5. **Clear tokens on logout** and redirect to login
6. **Use HTTPS** in production (never HTTP)
7. **Validate user input** before sending to API
8. **Handle rate limits gracefully** - show user-friendly messages
9. **Don't reveal** which field (email/phone) caused login failure
10. **Implement timeout** for API requests (e.g., 10 seconds)

### Token Storage Examples

**React Native / Expo:**
```javascript
import * as SecureStore from 'expo-secure-store';

// Store token
await SecureStore.setItemAsync('access_token', token);

// Retrieve token
const token = await SecureStore.getItemAsync('access_token');
```

**Web (using httpOnly cookies - backend implementation needed):**
```javascript
// Backend sets cookie with httpOnly flag
// Frontend doesn't need to handle tokens manually
// Cookies automatically sent with requests
```

---

## Testing

### Postman Collection
Import the following requests into Postman for testing:

**Register:**
- Method: POST
- URL: `http://localhost:8080/api/v1/auth/register`
- Body (JSON):
```json
{
  "email": "test@example.com",
  "password": "TestPass123!",
  "first_name": "Test",
  "last_name": "User",
  "role": "eater"
}
```

**Login:**
- Method: POST
- URL: `http://localhost:8080/api/v1/auth/login`
- Body (JSON):
```json
{
  "email": "test@example.com",
  "password": "TestPass123!"
}
```

---

## Support

For questions or issues, contact the backend team or create an issue in the repository.

**Version:** 1.0.0  
**Last Updated:** October 20, 2025

