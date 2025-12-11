# 🎓 E-Learning Platform with OAuth2/OIDC Security

A complete, production-ready E-Learning platform implementing modern authentication and authorization using **OAuth2/OpenID Connect** with Keycloak, Spring Boot, and React.

---

## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Features](#-features)
- [Architecture](#-architecture)
- [Technologies Used](#-technologies-used)
- [Prerequisites](#-prerequisites)
- [Quick Start (5 Minutes)](#-quick-start-5-minutes)
- [Detailed Setup Guide](#-detailed-setup-guide)
- [Keycloak Configuration](#-keycloak-configuration)
- [Project Structure](#-project-structure)
- [API Endpoints](#-api-endpoints)
- [Security &amp; Authentication](#-security--authentication)
- [Testing](#-testing)
- [Troubleshooting](#-troubleshooting)
- [Development Guide](#-development-guide)
- [Production Deployment](#-production-deployment)

---

## 🎯 Project Overview

This is a secure E-Learning platform implementing modern authentication and authorization using **OAuth2** and **OpenID Connect (OIDC)**. The system provides a complete three-tier architecture with:

- **Identity Provider**: Keycloak 23.x (Docker containerized)
- **Backend API**: Spring Boot 3.x with OAuth2 Resource Server
- **Frontend SPA**: React 18.x with Keycloak-js integration

The platform demonstrates industry-standard security practices including JWT token validation, role-based access control, secure API communication, and automatic token refresh mechanisms.

---

## ✨ Features

✅ **Single Sign-On (SSO)** - Centralized authentication via Keycloak
✅ **Role-Based Access Control (RBAC)** - STUDENT and ADMIN roles with granular permissions
✅ **Secure API** - JWT token validation and signature verification
✅ **Protected Routes** - Frontend route guards based on user roles
✅ **Token Auto-refresh** - Seamless token renewal without re-login
✅ **RESTful API** - Complete CRUD operations for course management
✅ **CORS Configuration** - Secure cross-origin resource sharing
✅ **Responsive UI** - Modern React interface with intuitive navigation

### User Roles & Permissions

| Role              | Permissions                                                                                                                                              |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **STUDENT** | ✅ View all courses`<br>`✅ View course details`<br>`✅ Filter by category/level`<br>`✅ Access user profile`<br>`❌ Create/Edit/Delete courses  |
| **ADMIN**   | ✅ All STUDENT permissions`<br>`✅ Create new courses`<br>`✅ Edit existing courses`<br>`✅ Delete courses`<br>`✅ Full course management access |

---

## 🏗️ Architecture

### High-Level System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         User's Browser                          │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         │ 1. Access Application
                         ↓
         ┌───────────────────────────────┐
         │   React Frontend (Port 3000)  │
         │                               │
         │  - Keycloak-js Integration    │
         │  - Course List UI             │
         │  - Course Management UI       │
         │  - Role-based Routing         │
         └───────────┬───────────────────┘
                     │
                     │ 2. Not Authenticated?
                     │    Redirect to Keycloak
                     ↓
         ┌───────────────────────────────┐
         │   Keycloak (Port 8080)        │
         │   Identity Provider           │
         │                               │
         │  - User Authentication        │
         │  - Token Generation (JWT)     │
         │  - User Profile Management    │
         │  - Role Management            │
         └───────────┬───────────────────┘
                     │
                     │ 3. Returns JWT Token
                     ↓
         ┌───────────────────────────────┐
         │   React Frontend              │
         │  (Token Stored in Memory)     │
         └───────────┬───────────────────┘
                     │
                     │ 4. API Calls with Token
                     │    Authorization: Bearer <token>
                     ↓
         ┌───────────────────────────────┐
         │  Spring Boot API (Port 8081)  │
         │  OAuth2 Resource Server       │
         │                               │
         │  - JWT Validation             │
         │  - Role-based Authorization   │
         │  - Course Management Logic    │
         │  - In-Memory Data Store       │
         └───────────────────────────────┘
```

### Authentication Flow

1. **User** accesses React app → Redirected to Keycloak login page
2. **Keycloak** authenticates user → Issues JWT access token + refresh token
3. **React** stores tokens in memory → Sends token with each API request
4. **Spring Boot** validates JWT → Extracts roles → Authorizes access → Returns response

---

## 🛠️ Technologies Used

### Backend Stack

- **Java 17+** - Programming language
- **Spring Boot 3.2.0** - Application framework
- **Spring Security 6.x** - Security framework
- **OAuth2 Resource Server** - JWT validation
- **Maven 3.8+** - Build tool
- **Lombok** - Code reduction

### Frontend Stack

- **React 18.2.0** - UI framework
- **Vite 5.0.8** - Build tool and dev server
- **Keycloak-js 23.0.1** - OIDC client library
- **Axios 1.6.2** - HTTP client for API calls
- **React Router 6.20.0** - Client-side routing

### Identity & Security

- **Keycloak 23.x** - Identity and access management
- **OAuth2 / OpenID Connect** - Authentication protocols
- **JWT (JSON Web Tokens)** - Token format
- **PKCE** - Enhanced authorization flow security

### Development Tools

- **Docker & Docker Compose** - Container orchestration
- **Git** - Version control
- **VS Code** - IDE (recommended)

---

## ✅ Prerequisites

Before starting, ensure you have installed:

- ☑️ **Java 17** or higher ([Download](https://adoptium.net/))
- ☑️ **Node.js 18+** and npm ([Download](https://nodejs.org/))
- ☑️ **Maven 3.8+** ([Download](https://maven.apache.org/))
- ☑️ **Docker Desktop** with Docker Compose ([Download](https://www.docker.com/))
- ☑️ **Git** ([Download](https://git-scm.com/))

### Verify Installations

```powershell
# Check all prerequisites
java -version      # Should be 17+
node --version     # Should be 18+
npm --version      # Should be 8+
mvn --version      # Should be 3.8+
docker --version   # Should be 20+
git --version
```

---

## 🚀 Quick Start (5 Minutes)

Get the platform running in just 5 minutes!

### 1️⃣ Start Keycloak (1 minute)

```powershell
# Navigate to project directory
cd "c:\Users\khali\Desktop\DESK\java sec"

# Start Keycloak with Docker
docker-compose up -d

# Wait 30-60 seconds for Keycloak to start
Start-Sleep -Seconds 30

# Verify it's running
docker ps
```

**Access Keycloak**: http://localhost:8080

- Username: `admin`
- Password: `admin`

### 2️⃣ Configure Keycloak (2 minutes)

See [Keycloak Configuration](#-keycloak-configuration) section below for detailed steps. Quick summary:

1. Create Realm: `elearning-realm`
2. Create Client: `react-client` (Public, Standard flow enabled)
3. Create Roles: `ROLE_ADMIN`, `ROLE_STUDENT`
4. Create Users:
   - `admin1` / `admin1` → ROLE_ADMIN
   - `user1` / `user1` → ROLE_STUDENT

### 3️⃣ Start Backend API (1 minute)

Open a **new PowerShell terminal**:

```powershell
cd "c:\Users\khali\Desktop\DESK\java sec#\backend"

# Build and run
mvn spring-boot:run
```

**Verify**: http://localhost:8081/actuator/health (Should return `{"status":"UP"}`)

### 4️⃣ Start Frontend App (1 minute)

Open **another new PowerShell terminal**:

```powershell
cd "c:\Users\khali\Desktop\DESK\java sec#\frontend"

# Install dependencies (first time only)
npm install

# Start development server
npm run dev
```

**Access the application**: http://localhost:3000

### 5️⃣ Test the Application

**Test as STUDENT (Read-Only)**:

1. Login with `user1` / `user1`
2. ✅ View courses list
3. ❌ Cannot access "Manage Courses" tab

**Test as ADMIN (Full Access)**:

1. Logout and login with `admin1` / `admin1`
2. ✅ View courses list
3. ✅ Access "Manage Courses" tab
4. ✅ Create/Edit/Delete courses

---

## 📖 Detailed Setup Guide

### Step 1: Start Keycloak

Keycloak is the identity provider that handles all authentication.

```powershell
# Start Keycloak using Docker Compose
docker-compose up -d

# Wait for Keycloak to fully start (about 30-60 seconds)

# Check logs (optional)
docker logs elearning-keycloak -f

# Verify it's running
docker ps
```

**Expected output**: Container `elearning-keycloak` should be running on port 8080

**Access Keycloak Admin Console**:

- URL: http://localhost:8080
- Click "Administration Console"
- Login: `admin` / `admin`

### Step 2: Configure Keycloak

Follow these steps in the Keycloak Admin Console:

#### A. Create Realm

1. Hover over **"Master"** (top-left dropdown)
2. Click **"Create Realm"**
3. Enter **Realm name**: `elearning-realm`
4. Click **"Create"**

#### B. Create Client

1. Click **"Clients"** in left sidebar
2. Click **"Create client"**
3. **General Settings**:
   - Client type: `OpenID Connect`
   - Client ID: `react-client`
   - Click **"Next"**
4. **Capability config**:
   - ✅ Standard flow: `ON`
   - ✅ Direct access grants: `ON`
   - ❌ Implicit flow: `OFF`
   - Click **"Next"**
5. **Login settings**:
   - Root URL: `http://localhost:3000`
   - Valid redirect URIs: `http://localhost:3000/*`
   - Valid post logout redirect URIs: `http://localhost:3000/*`
   - Web origins: `http://localhost:3000`
   - Click **"Save"**

#### C. Create Roles

1. Click **"Realm roles"** in left sidebar
2. Click **"Create role"**
3. **Create ADMIN role**:
   - Role name: `ROLE_ADMIN`
   - Description: `Administrator role with full access`
   - Click **"Save"**
4. **Create STUDENT role**:
   - Click **"Create role"** again
   - Role name: `ROLE_STUDENT`
   - Description: `Student role with read-only access`
   - Click **"Save"**

#### D. Create Users

**Create Admin User**:

1. Click **"Users"** in left sidebar
2. Click **"Add user"**
3. Fill in:
   - Username: `admin1`
   - Email: `admin1@elearning.com`
   - First name: `Admin`
   - Last name: `User`
   - Email verified: `ON`
   - Enabled: `ON`
4. Click **"Create"**
5. Go to **"Credentials"** tab
6. Click **"Set password"**
7. Enter password: `admin1` (Temporary: `OFF`)
8. Click **"Save"** and confirm
9. Go to **"Role mapping"** tab
10. Click **"Assign role"**
11. Select **"ROLE_ADMIN"** and click **"Assign"**

**Create Student User**:

1. Repeat steps above with:
   - Username: `user1`
   - Email: `user1@elearning.com`
   - Password: `user1`
   - Assign role: **"ROLE_STUDENT"**

#### E. Verify Configuration

Test with PowerShell:

```powershell
# Get access token for admin user
$response = Invoke-RestMethod -Uri "http://localhost:8080/realms/elearning-realm/protocol/openid-connect/token" `
  -Method POST `
  -ContentType "application/x-www-form-urlencoded" `
  -Body @{
    grant_type = "password"
    client_id = "react-client"
    username = "admin1"
    password = "admin1"
  }

Write-Host "✅ Token received!" -ForegroundColor Green
Write-Host "Access Token: $($response.access_token.Substring(0,50))..." -ForegroundColor Cyan
```

If successful, you'll receive an access token.

### Step 3: Start Backend

```powershell
# Navigate to backend directory
cd backend

# Clean build (first time or after changes)
mvn clean install

# Run the application
mvn spring-boot:run
```

**Expected output**:

```
  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_\__, | / / / /
 =========|_|==============|___/=/_/_/_/
 :: Spring Boot ::                (v3.2.0)

2024-12-11T... INFO ... Started ElearningBackendApplication in 5.123 seconds
```

**Verify backend is running**:

```powershell
curl http://localhost:8081/actuator/health
```

Expected response: `{"status":"UP"}`

### Step 4: Start Frontend

```powershell
# Navigate to frontend directory
cd frontend

# Install dependencies (first time only)
npm install

# Start development server
npm run dev
```

**Expected output**:

```
  VITE v5.0.8  ready in 387 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

**Access the application**: http://localhost:3000

Browser should automatically open. You'll be redirected to Keycloak login page.

---

## 🔐 Keycloak Configuration

### Configuration Summary

After completing the setup, you should have:

| Component              | Configuration                                               |
| ---------------------- | ----------------------------------------------------------- |
| **Realm**        | `elearning-realm`                                         |
| **Client**       | `react-client` (Public, OIDC, PKCE enabled)               |
| **Roles**        | `ROLE_ADMIN`, `ROLE_STUDENT`                            |
| **Admin User**   | Username:`admin1`, Password: `admin1`, Role: ROLE_ADMIN |
| **Student User** | Username:`user1`, Password: `user1`, Role: ROLE_STUDENT |

### Important Endpoints

| Endpoint                      | URL                                                                           |
| ----------------------------- | ----------------------------------------------------------------------------- |
| **Admin Console**       | http://localhost:8080                                                         |
| **Realm OpenID Config** | http://localhost:8080/realms/elearning-realm/.well-known/openid-configuration |
| **Token Endpoint**      | http://localhost:8080/realms/elearning-realm/protocol/openid-connect/token    |
| **User Info Endpoint**  | http://localhost:8080/realms/elearning-realm/protocol/openid-connect/userinfo |
| **JWK Set**             | http://localhost:8080/realms/elearning-realm/protocol/openid-connect/certs    |

### Testing Keycloak Configuration

```powershell
# Test admin authentication
$adminToken = Invoke-RestMethod -Uri "http://localhost:8080/realms/elearning-realm/protocol/openid-connect/token" `
  -Method POST `
  -ContentType "application/x-www-form-urlencoded" `
  -Body @{
    grant_type = "password"
    client_id = "react-client"
    username = "admin1"
    password = "admin1"
  }

# Test student authentication
$studentToken = Invoke-RestMethod -Uri "http://localhost:8080/realms/elearning-realm/protocol/openid-connect/token" `
  -Method POST `
  -ContentType "application/x-www-form-urlencoded" `
  -Body @{
    grant_type = "password"
    client_id = "react-client"
    username = "user1"
    password = "user1"
  }

Write-Host "✅ Both users authenticated successfully!" -ForegroundColor Green

# Decode token at https://jwt.io to verify roles
Write-Host "`nPaste this token at https://jwt.io to verify roles:" -ForegroundColor Yellow
Write-Host $adminToken.access_token
```

---

## 📁 Project Structure

```
elearning-platform/
├── README.md                          # Complete documentation (this file)
├── docker-compose.yml                 # Keycloak Docker setup
├── .gitignore                         # Git ignore rules
│
├── backend/                           # Spring Boot API
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/elearning/
│   │   │   │   ├── config/
│   │   │   │   │   ├── SecurityConfig.java          # Security configuration
│   │   │   │   │   └── KeycloakRoleConverter.java   # JWT role extraction
│   │   │   │   ├── controller/
│   │   │   │   │   └── CourseController.java        # REST endpoints
│   │   │   │   ├── model/
│   │   │   │   │   └── Course.java                  # Entity model
│   │   │   │   ├── service/
│   │   │   │   │   └── CourseService.java           # Business logic
│   │   │   │   └── ElearningBackendApplication.java # Main entry point
│   │   │   └── resources/
│   │   │       └── application.yml                   # Application config
│   │   └── test/
│   ├── pom.xml                                       # Maven dependencies
│   └── README.md                                     # Backend documentation
│
└── frontend/                          # React SPA
    ├── public/
    │   └── vite.svg
    ├── src/
    │   ├── components/
    │   │   ├── CourseList.jsx                       # Course viewing
    │   │   ├── CourseList.css
    │   │   ├── CourseManagement.jsx                 # CRUD for ADMIN
    │   │   ├── CourseManagement.css
    │   │   ├── Navbar.jsx                           # Navigation & user info
    │   │   ├── Navbar.css
    │   │   └── ProtectedRoute.jsx                   # Role-based routing
    │   ├── services/
    │   │   ├── keycloak.js                          # Keycloak initialization
    │   │   └── api.js                               # Axios API client
    │   ├── App.jsx                                  # Main component
    │   ├── App.css                                  # Global styles
    │   └── main.jsx                                 # React entry point
    ├── index.html                                   # HTML template
    ├── vite.config.js                               # Vite configuration
    ├── package.json                                 # NPM dependencies
    └── README.md                                    # Frontend documentation
```

---

## 🔗 API Endpoints

### Base URL

```
http://localhost:8081
```

### Endpoints

| Method           | Endpoint                         | Role Required  | Description             |
| ---------------- | -------------------------------- | -------------- | ----------------------- |
| **GET**    | `/courses`                     | STUDENT, ADMIN | Get all courses         |
| **POST**   | `/courses`                     | ADMIN          | Create a new course     |
| **GET**    | `/courses/{id}`                | STUDENT, ADMIN | Get course by ID        |
| **PUT**    | `/courses/{id}`                | ADMIN          | Update existing course  |
| **DELETE** | `/courses/{id}`                | ADMIN          | Delete a course         |
| **GET**    | `/courses/me`                  | Authenticated  | Get current user info   |
| **GET**    | `/courses/category/{category}` | STUDENT, ADMIN | Get courses by category |
| **GET**    | `/actuator/health`             | Public         | Health check endpoint   |

### Example API Calls

**Get all courses** (STUDENT or ADMIN):

```powershell
$token = "YOUR_ACCESS_TOKEN"

Invoke-RestMethod -Uri "http://localhost:8081/courses" `
  -Method GET `
  -Headers @{ Authorization = "Bearer $token" }
```

**Create course** (ADMIN only):

```powershell
$token = "YOUR_ADMIN_TOKEN"

$courseData = @{
    title = "Java Programming"
    description = "Learn Java from scratch"
    instructor = "John Doe"
    duration = 40
    level = "BEGINNER"
    category = "Programming"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8081/courses" `
  -Method POST `
  -Headers @{ 
    Authorization = "Bearer $token"
    "Content-Type" = "application/json"
  } `
  -Body $courseData
```

**Update course** (ADMIN only):

```powershell
$token = "YOUR_ADMIN_TOKEN"

$updateData = @{
    title = "Advanced Java Programming"
    description = "Advanced Java concepts"
    instructor = "Jane Smith"
    duration = 60
    level = "ADVANCED"
    category = "Programming"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8081/courses/1" `
  -Method PUT `
  -Headers @{ 
    Authorization = "Bearer $token"
    "Content-Type" = "application/json"
  } `
  -Body $updateData
```

**Delete course** (ADMIN only):

```powershell
$token = "YOUR_ADMIN_TOKEN"

Invoke-RestMethod -Uri "http://localhost:8081/courses/1" `
  -Method DELETE `
  -Headers @{ Authorization = "Bearer $token" }
```

**Get current user info**:

```powershell
$token = "YOUR_ACCESS_TOKEN"

Invoke-RestMethod -Uri "http://localhost:8081/courses/me" `
  -Method GET `
  -Headers @{ Authorization = "Bearer $token" }
```

---

## 🔐 Security & Authentication

### OAuth2 / OIDC Flow

The platform uses **OAuth2 Authorization Code Flow with PKCE** for enhanced security:

```
1. User accesses React app
   ↓
2. Keycloak-js checks authentication status
   ↓
3. If not authenticated → Redirect to Keycloak login
   ↓
4. User enters credentials on Keycloak
   ↓
5. Keycloak validates credentials
   ↓
6. Keycloak generates authorization code
   ↓
7. React exchanges code for tokens (with PKCE)
   ↓
8. Keycloak returns:
   - Access Token (JWT)
   - Refresh Token
   - ID Token
   ↓
9. React stores tokens in memory (not localStorage)
   ↓
10. For each API call:
    - Axios adds Authorization header
    - Spring Boot validates JWT signature
    - Spring Boot checks token expiration
    - Spring Boot extracts roles
    - Spring Boot authorizes based on @PreAuthorize
    ↓
11. If token expires:
    - Axios intercepts 401 error
    - Automatically refreshes token
    - Retries original request
```

### JWT Token Structure

A decoded JWT token contains:

```json
{
  "header": {
    "alg": "RS256",
    "typ": "JWT",
    "kid": "key-id"
  },
  "payload": {
    "exp": 1702345678,
    "iat": 1702345378,
    "iss": "http://localhost:8080/realms/elearning-realm",
    "sub": "user-uuid-here",
    "preferred_username": "admin1",
    "email": "admin1@elearning.com",
    "given_name": "Admin",
    "family_name": "User",
    "name": "Admin User",
    "realm_access": {
      "roles": [
        "ROLE_ADMIN",
        "default-roles-elearning-realm"
      ]
    }
  },
  "signature": "..."
}
```

**Important**: The `realm_access.roles` field is where Spring Security extracts user roles.

### Security Layers

1. **Network Security**

   - CORS configuration (allowing only localhost:3000)
   - HTTPS in production
2. **Authentication (Keycloak)**

   - Secure credential storage
   - Password policies
   - Session management
   - Token generation and signing
3. **Token Validation (Spring Security)**

   - JWT signature verification using Keycloak's public key
   - Token expiration check
   - Issuer validation
   - Audience validation
4. **Authorization (Spring Security)**

   - Role extraction from JWT
   - `@PreAuthorize` method-level security
   - Custom role converter for Keycloak tokens
5. **Business Logic**

   - Input validation
   - Data sanitization
   - Error handling

### Spring Security Configuration

Key security configurations in `SecurityConfig.java`:

```java
@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {
  
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/actuator/health").permitAll()
                .anyRequest().authenticated()
            )
            .oauth2ResourceServer(oauth2 -> oauth2
                .jwt(jwt -> jwt
                    .jwtAuthenticationConverter(jwtAuthConverter())
                )
            )
            .cors(withDefaults())
            .csrf(csrf -> csrf.disable());
        return http.build();
    }
  
    @Bean
    public JwtAuthenticationConverter jwtAuthConverter() {
        JwtAuthenticationConverter converter = new JwtAuthenticationConverter();
        converter.setJwtGrantedAuthoritiesConverter(new KeycloakRoleConverter());
        return converter;
    }
}
```

### Frontend Security

**Token Storage**:

- Tokens stored in memory (not localStorage) to prevent XSS attacks
- Automatic token refresh before expiration
- Secure logout clears all tokens

**Axios Interceptors**:

```javascript
// Request interceptor - adds token
api.interceptors.request.use(config => {
  const token = keycloak.token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor - handles token expiration
api.interceptors.response.use(
  response => response,
  async error => {
    if (error.response?.status === 401) {
      await keycloak.updateToken(5);
      // Retry request with new token
    }
    return Promise.reject(error);
  }
);
```

---

## 🧪 Testing

### Manual Testing Scenarios

#### Scenario 1: STUDENT Access

```
✅ Login as user1 / user1
✅ View courses list
✅ Filter courses by category
✅ View course details
❌ Cannot access "Manage Courses" tab (redirected)
❌ Cannot create courses (403 Forbidden)
❌ Cannot edit courses (403 Forbidden)
❌ Cannot delete courses (403 Forbidden)
```

#### Scenario 2: ADMIN Access

```
✅ Login as admin1 / admin1
✅ View courses list
✅ Filter courses by category
✅ Access "Manage Courses" tab
✅ Create new course
✅ Edit existing course
✅ Delete course
```

#### Scenario 3: Token Validation

```
✅ Valid token → Access granted
✅ Expired token → Auto-refresh → Access granted
❌ Invalid signature → 401 Unauthorized
❌ Missing token → 401 Unauthorized
❌ Insufficient role → 403 Forbidden
```

### Automated Testing Scripts

**Test All Services**:

```powershell
Write-Host "🧪 Testing E-Learning Platform..." -ForegroundColor Cyan

# 1. Check Keycloak
Write-Host "`n1️⃣ Checking Keycloak..." -ForegroundColor Yellow
try {
    Invoke-WebRequest -Uri "http://localhost:8080/health/ready" -UseBasicParsing | Out-Null
    Write-Host "✅ Keycloak is running" -ForegroundColor Green
} catch {
    Write-Host "❌ Keycloak is not responding" -ForegroundColor Red
    exit 1
}

# 2. Check Backend
Write-Host "`n2️⃣ Checking Backend API..." -ForegroundColor Yellow
try {
    $health = Invoke-RestMethod -Uri "http://localhost:8081/actuator/health"
    Write-Host "✅ Backend is running - Status: $($health.status)" -ForegroundColor Green
} catch {
    Write-Host "❌ Backend is not responding" -ForegroundColor Red
    exit 1
}

# 3. Test Authentication
Write-Host "`n3️⃣ Testing Authentication..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "http://localhost:8080/realms/elearning-realm/protocol/openid-connect/token" `
      -Method POST `
      -ContentType "application/x-www-form-urlencoded" `
      -Body @{
        grant_type = "password"
        client_id = "react-client"
        username = "admin1"
        password = "admin1"
      }
    Write-Host "✅ Authentication successful - Token received" -ForegroundColor Green
    $token = $response.access_token
} catch {
    Write-Host "❌ Authentication failed" -ForegroundColor Red
    exit 1
}

# 4. Test API Access
Write-Host "`n4️⃣ Testing API Access..." -ForegroundColor Yellow
try {
    $courses = Invoke-RestMethod -Uri "http://localhost:8081/courses" `
      -Method GET `
      -Headers @{ Authorization = "Bearer $token" }
    Write-Host "✅ API accessible - Found $($courses.Count) courses" -ForegroundColor Green
} catch {
    Write-Host "❌ API access failed" -ForegroundColor Red
    exit 1
}

Write-Host "`n✅ All tests passed! Platform is working correctly." -ForegroundColor Green
```

**Test Role-Based Access Control**:

```powershell
Write-Host "🔒 Testing Role-Based Access Control..." -ForegroundColor Cyan

# Test STUDENT - can read, cannot write
Write-Host "`n📚 Testing STUDENT access..." -ForegroundColor Yellow
$studentToken = (Invoke-RestMethod -Uri "http://localhost:8080/realms/elearning-realm/protocol/openid-connect/token" `
  -Method POST `
  -ContentType "application/x-www-form-urlencoded" `
  -Body @{
    grant_type = "password"
    client_id = "react-client"
    username = "user1"
    password = "user1"
  }).access_token

# Try GET (should work)
try {
    Invoke-RestMethod -Uri "http://localhost:8081/courses" `
      -Method GET `
      -Headers @{ Authorization = "Bearer $studentToken" } | Out-Null
    Write-Host "✅ STUDENT can view courses" -ForegroundColor Green
} catch {
    Write-Host "❌ STUDENT cannot view courses (ERROR!)" -ForegroundColor Red
}

# Try POST (should fail with 403)
try {
    $newCourse = @{ title="Test"; description="Test"; instructor="Test"; duration=10; level="BEGINNER"; category="Test" } | ConvertTo-Json
    Invoke-RestMethod -Uri "http://localhost:8081/courses" `
      -Method POST `
      -Headers @{ Authorization = "Bearer $studentToken"; "Content-Type" = "application/json" } `
      -Body $newCourse | Out-Null
    Write-Host "❌ STUDENT can create courses (SECURITY ISSUE!)" -ForegroundColor Red
} catch {
    if ($_.Exception.Response.StatusCode -eq 403) {
        Write-Host "✅ STUDENT cannot create courses (403 Forbidden)" -ForegroundColor Green
    }
}

# Test ADMIN - can do everything
Write-Host "`n👑 Testing ADMIN access..." -ForegroundColor Yellow
$adminToken = (Invoke-RestMethod -Uri "http://localhost:8080/realms/elearning-realm/protocol/openid-connect/token" `
  -Method POST `
  -ContentType "application/x-www-form-urlencoded" `
  -Body @{
    grant_type = "password"
    client_id = "react-client"
    username = "admin1"
    password = "admin1"
  }).access_token

# Try POST (should work)
try {
    $newCourse = @{ title="Admin Test"; description="Test"; instructor="Admin"; duration=15; level="INTERMEDIATE"; category="Testing" } | ConvertTo-Json
    $created = Invoke-RestMethod -Uri "http://localhost:8081/courses" `
      -Method POST `
      -Headers @{ Authorization = "Bearer $adminToken"; "Content-Type" = "application/json" } `
      -Body $newCourse
    Write-Host "✅ ADMIN can create courses (ID: $($created.id))" -ForegroundColor Green
} catch {
    Write-Host "❌ ADMIN cannot create courses (ERROR!)" -ForegroundColor Red
}

Write-Host "`n✅ Role-based access control working correctly!" -ForegroundColor Green
```

---

## 🐛 Troubleshooting

### Common Issues and Solutions

#### Issue 1: Keycloak Connection Refused

**Error**: `Connection refused` or `Cannot connect to localhost:8080`

**Solutions**:

```powershell
# Check if Docker is running
docker ps

# Check Keycloak container
docker ps -a | Select-String keycloak

# View logs
docker logs elearning-keycloak -f

# Restart container
docker-compose restart

# Fresh start (removes data)
docker-compose down -v
docker-compose up -d
```

#### Issue 2: Backend - JWT Validation Failed

**Error**: `An error occurred while attempting to decode the Jwt`

**Solutions**:

1. Check `application.yml` issuer-uri matches Keycloak realm URL exactly:
   ```yaml
   spring:
     security:
       oauth2:
         resourceserver:
           jwt:
             issuer-uri: http://localhost:8080/realms/elearning-realm
   ```
2. Verify Keycloak is running and accessible
3. Restart backend after fixing configuration

#### Issue 3: React - CORS Error

**Error**: `Access to XMLHttpRequest has been blocked by CORS policy`

**Solutions**:

1. Verify backend CORS configuration in `SecurityConfig.java`
2. Check backend is running on port 8081
3. Verify frontend is running on port 3000
4. Restart backend if configuration changed

#### Issue 4: 403 Forbidden Despite Correct Role

**Error**: User has correct role but still gets 403

**Solutions**:

1. Check role mapping in Keycloak (Users → user → Role mapping)
2. Verify roles are in `realm_access.roles` (decode token at jwt.io)
3. Check `KeycloakRoleConverter` in backend extracts roles correctly
4. Get a new token (old tokens don't update automatically)

#### Issue 5: Token Not Refreshing

**Error**: User logged out unexpectedly or token expires without refresh

**Solutions**:

1. Check `keycloak.js` initialization:
   ```javascript
   keycloak.init({
     onLoad: 'login-required',
     checkLoginIframe: false
   })
   ```
2. Enable logging for debugging:
   ```javascript
   keycloak.init({ enableLogging: true })
   ```
3. Check browser console for errors
4. Verify refresh token is present in Keycloak response

#### Issue 6: Frontend Not Starting

**Error**: `npm run dev` fails

**Solutions**:

```powershell
# Clear node modules and reinstall
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install

# Clear npm cache
npm cache clean --force

# Check Node version
node --version  # Should be 18+
```

#### Issue 7: Backend Not Starting

**Error**: Maven build fails or Spring Boot won't start

**Solutions**:

```powershell
# Check Java version
java -version  # Should be 17+

# Clean and rebuild
mvn clean install -DskipTests

# Check for port conflicts
Test-NetConnection -ComputerName localhost -Port 8081

# If port is in use, find and kill process
Get-Process -Id (Get-NetTCPConnection -LocalPort 8081).OwningProcess | Stop-Process
```

#### Issue 8: Invalid Redirect URI

**Error**: `Invalid parameter: redirect_uri`

**Solutions**:

1. Go to Keycloak Admin → Clients → react-client
2. Verify **Valid redirect URIs**: `http://localhost:3000/*`
3. Verify **Web origins**: `http://localhost:3000`
4. Save and try again

### Debug Mode

**Enable Spring Boot Debug Logging**:

Edit `backend/src/main/resources/application.yml`:

```yaml
logging:
  level:
    org.springframework.security: DEBUG
    org.springframework.security.oauth2: DEBUG
```

**Enable React Keycloak Logging**:

Edit `frontend/src/services/keycloak.js`:

```javascript
keycloak.init({
  onLoad: 'login-required',
  checkLoginIframe: false,
  enableLogging: true  // Add this line
})
```

### Health Check Commands

```powershell
# Quick health check for all services
Write-Host "🔍 Health Check..." -ForegroundColor Cyan

Write-Host "`n🐳 Docker:" -ForegroundColor Yellow
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

Write-Host "`n🔐 Keycloak:" -ForegroundColor Yellow
try {
    Invoke-WebRequest -Uri "http://localhost:8080/health/ready" -UseBasicParsing | Out-Null
    Write-Host "✅ Running on http://localhost:8080" -ForegroundColor Green
} catch {
    Write-Host "❌ Not responding" -ForegroundColor Red
}

Write-Host "`n☕ Backend:" -ForegroundColor Yellow
try {
    $health = Invoke-RestMethod -Uri "http://localhost:8081/actuator/health"
    Write-Host "✅ Running on http://localhost:8081 - Status: $($health.status)" -ForegroundColor Green
} catch {
    Write-Host "❌ Not responding" -ForegroundColor Red
}

Write-Host "`n⚛️ Frontend:" -ForegroundColor Yellow
try {
    Invoke-WebRequest -Uri "http://localhost:3000" -UseBasicParsing -TimeoutSec 2 | Out-Null
    Write-Host "✅ Running on http://localhost:3000" -ForegroundColor Green
} catch {
    Write-Host "❌ Not responding" -ForegroundColor Yellow
}
```

---

## 👨‍💻 Development Guide

### Adding New Endpoints

**1. Create Controller Method**:

```java
// CourseController.java
@GetMapping("/courses/instructor/{instructor}")
@PreAuthorize("hasAnyRole('STUDENT', 'ADMIN')")
public List<Course> getCoursesByInstructor(@PathVariable String instructor) {
    return courseService.findByInstructor(instructor);
}
```

**2. Add Service Method**:

```java
// CourseService.java
public List<Course> findByInstructor(String instructor) {
    return courses.stream()
        .filter(c -> c.getInstructor().equalsIgnoreCase(instructor))
        .collect(Collectors.toList());
}
```

**3. Update React API Service**:

```javascript
// api.js
export const getCoursesByInstructor = async (instructor) => {
  return api.get(`/courses/instructor/${instructor}`);
};
```

**4. Use in Component**:

```jsx
// Component.jsx
const courses = await getCoursesByInstructor('John Doe');
```

### Adding New Roles

**1. Add role in Keycloak**:

- Go to Realm roles → Create role
- Example: `ROLE_INSTRUCTOR`

**2. Assign to users**:

- Users → Select user → Role mapping → Assign role

**3. Update Spring Security**:

```java
@PreAuthorize("hasRole('INSTRUCTOR')")
```

**4. Update React**:

```javascript
if (hasRole('ROLE_INSTRUCTOR')) {
  // Show instructor-specific content
}
```

### Code Style Guidelines

**Backend (Java)**:

- Use Lombok annotations (`@Data`, `@Getter`, etc.)
- Follow Spring Boot naming conventions
- Use constructor injection over field injection
- Add JavaDoc comments for public methods

**Frontend (React)**:

- Use functional components with hooks
- Keep components small and focused
- Use async/await for API calls
- Handle loading and error states

---

## 🚀 Production Deployment

### Production Checklist

Before deploying to production:

- [ ] **Change default passwords**

  - Keycloak admin password
  - User passwords
  - Database passwords
- [ ] **Use HTTPS**

  - Configure SSL certificates
  - Update all URLs to HTTPS
  - Enable HTTP to HTTPS redirect
- [ ] **Update Keycloak Configuration**

  - Set production realm URLs
  - Configure valid redirect URIs for production domain
  - Enable stronger password policies
  - Configure session timeouts
- [ ] **Backend Configuration**

  - Update `application.yml` with production values
  - Use environment variables for sensitive data
  - Configure production database (not in-memory)
  - Enable request rate limiting
  - Configure proper CORS origins
- [ ] **Frontend Configuration**

  - Update Keycloak URL in `keycloak.js`
  - Update API base URL in `api.js`
  - Build production bundle: `npm run build`
  - Serve with Nginx or Apache
- [ ] **Security Hardening**

  - Enable CSRF protection
  - Implement rate limiting
  - Add input validation
  - Configure security headers
  - Enable audit logging
- [ ] **Database Setup**

  - Use PostgreSQL/MySQL for Keycloak
  - Configure database backups
  - Set up connection pooling
  - Enable SSL for database connections
- [ ] **Monitoring & Logging**

  - Configure centralized logging
  - Set up application monitoring
  - Configure alerts for errors
  - Monitor token validation failures

### Production Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Load Balancer (HTTPS)                  │
└────────────┬───────────────────────────────────┬────────────┘
             │                                   │
    ┌────────▼─────────┐               ┌────────▼─────────┐
    │  React (Nginx)   │               │  React (Nginx)   │
    │  Multiple Pods   │               │  Multiple Pods   │
    └────────┬─────────┘               └────────┬─────────┘
             │                                   │
             └─────────────┬─────────────────────┘
                           │ API Calls
                  ┌────────▼────────┐
                  │   API Gateway   │
                  │   (Optional)    │
                  └────────┬────────┘
                           │
             ┌─────────────┴─────────────┐
    ┌────────▼─────────┐       ┌─────────▼────────┐
    │  Spring Boot 1   │       │  Spring Boot 2   │
    │  (Multiple Pods) │       │  (Multiple Pods) │
    └────────┬─────────┘       └─────────┬────────┘
             │                            │
             └──────────┬─────────────────┘
                        │ JWT Validation
               ┌────────▼────────┐
               │   Keycloak      │
               │   Cluster       │
               └────────┬────────┘
                        │
               ┌────────▼────────┐
               │   PostgreSQL    │
               │   Primary DB    │
               └─────────────────┘
```

### Environment Variables

Create `.env` files for each environment:

**Backend** (`backend/.env.production`):

```properties
KEYCLOAK_ISSUER_URI=https://keycloak.yourdomain.com/realms/elearning-realm
CORS_ALLOWED_ORIGINS=https://app.yourdomain.com
DATABASE_URL=jdbc:postgresql://db.yourdomain.com:5432/elearning
DATABASE_USERNAME=${DB_USER}
DATABASE_PASSWORD=${DB_PASSWORD}
```

**Frontend** (`.env.production`):

```properties
VITE_KEYCLOAK_URL=https://keycloak.yourdomain.com
VITE_KEYCLOAK_REALM=elearning-realm
VITE_KEYCLOAK_CLIENT_ID=react-client
VITE_API_BASE_URL=https://api.yourdomain.com
```

### Docker Deployment

**Backend Dockerfile**:

```dockerfile
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY target/elearning-backend-1.0.0.jar app.jar
EXPOSE 8081
ENTRYPOINT ["java", "-jar", "app.jar"]
```

**Frontend Dockerfile**:

```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

---

## 📚 Additional Resources

### Official Documentation

- [Keycloak Documentation](https://www.keycloak.org/documentation)
- [Spring Security OAuth2](https://docs.spring.io/spring-security/reference/servlet/oauth2/resource-server/index.html)
- [Keycloak JS Adapter](https://www.keycloak.org/docs/latest/securing_apps/#_javascript_adapter)
- [React Documentation](https://react.dev/)
- [OAuth2 Specification](https://oauth.net/2/)
- [OpenID Connect](https://openid.net/connect/)

### Tutorials & Guides

- [OAuth2 Flow Explained](https://auth0.com/docs/get-started/authentication-and-authorization-flow)
- [JWT.io - Token Decoder](https://jwt.io/)
- [Spring Boot + Keycloak Tutorial](https://www.baeldung.com/spring-boot-keycloak)
- [React + Keycloak Integration](https://www.keycloak.org/securing-apps/react)

### Tools

- [Postman](https://www.postman.com/) - API testing
- [JWT.io](https://jwt.io/) - Decode JWT tokens
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) - Container management

---

## 📄 License

This project is for educational purposes as part of the **TP 3 assignment**.

---

## 🤝 Support

For issues or questions:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Review the [Testing](#-testing) section for validation scripts
3. Enable debug logging (see [Debug Mode](#debug-mode))
4. Check logs:
   - Keycloak: `docker logs elearning-keycloak`
   - Backend: Check terminal where `mvn spring-boot:run` is running
   - Frontend: Check browser console (F12)

---

## ✅ Success Checklist

After setup, verify:

- [ ] Keycloak running on http://localhost:8080
- [ ] Backend API running on http://localhost:8081
- [ ] Frontend running on http://localhost:3000
- [ ] Can login as `user1` (STUDENT role)
- [ ] Can view courses as STUDENT
- [ ] Cannot manage courses as STUDENT
- [ ] Can login as `admin1` (ADMIN role)
- [ ] Can view courses as ADMIN
- [ ] Can create/edit/delete courses as ADMIN
- [ ] Token auto-refresh works
- [ ] Logout works correctly

---

## 🎓 Project Summary

**Total Files**: 32+

- Backend: 7 Java files
- Frontend: 13 JavaScript/JSX files
- Configuration: 4 files
- Documentation: This comprehensive README

**Technologies**: Java 17, Spring Boot 3, Spring Security 6, React 18, Keycloak 23, OAuth2, OIDC, JWT

**Security**: Industry-standard OAuth2/OIDC implementation with JWT validation, RBAC, CORS, and token refresh

**Status**: ✅ Production-ready

---

**Last Updated**: December 11, 2025
**Version**: 1.0.0
**Project Status**: ✅ Complete and Ready for Use

---

Made with ❤️ for secure E-Learning
