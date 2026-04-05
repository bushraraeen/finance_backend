 # This backend system is designed for a Finance Dashboard that manages financial records and provides analytics with role-based access control (RBAC).

It demonstrates backend development skills including API design, authentication, authorization, and structured data handling.

 # Roles & Permissions

viewer

Can access dashboard summaries and recent activity

# analyst

Can view financial records
Can access dashboard insights

# admin

Full access
Can manage users and financial records
# Core Features
User registration and login (JWT-based authentication)
Role-based access control using middleware
Financial record CRUD operations
Filtering and search support for records

# Dashboard analytics:
Total income and expenses
Category-wise totals
Monthly trends
Recent activity
MongoDB database using Mongoose
Setup Instructions
Create a .env file in the root directory
Add the following variables:

MONGO_URI
JWT_SECRET
PORT=5000

Install dependencies:

npm install

Run the server:

npm run dev

 # Authentication APIs

 # Register
POST /api/auth/register

Body:
{
"name": "User",
"email": "user@gmail.com
",
"password": "123456"
}

 # Login
POST /api/auth/login

Response:
{
"token": "JWT_TOKEN"
}

User Management (Admin Only)

Get All Users
GET /api/users

 # Update User Role
PUT /api/users/role/:id

Body:
{
"role": "admin"
}
# Update User Status
PUT /api/users/status/:id

Body:
{
"status": "active"
}

# Financial Records APIs

Create Record (Admin only)
POST /api/records

Body:
{
"amount": 5000,
"type": "income",
"category": "salary",
"date": "2026-04-04",
"note": "Monthly salary"
}

# Get All Records
GET /api/records

Optional Query Params:
type, category, startDate, endDate, search, page, limit

# Get Record by ID
GET /api/records/:id

# Update Record (Admin only)
PUT /api/records/:id

# Delete Record (Admin only)
DELETE /api/records/:id

# Dashboard APIs

Summary
GET /api/dashboard/summary

Category-wise Data
GET /api/dashboard/category

Monthly Trends
GET /api/dashboard/monthly

Recent Activity
GET /api/dashboard/recent

# Access Control
JWT is used for authentication
Middleware verifies token, user status, and role

Examples:

Viewer cannot create records
Analyst cannot modify records
Admin has full access
Error Handling

401 Unauthorized → Invalid or missing token
403 Forbidden → Access denied
400 Bad Request → Invalid input
404 Not Found → Resource not found

Testing

# Use Thunder Client or Postman:

Register a user
Login to get token
Add header:

 # Authorization: Bearer TOKEN

Test APIs based on role
Design Decisions
Separate endpoints for role and status updates
(/role/:id and /status/:id)
Middleware-based authentication and authorization
Clean separation: routes → controllers → models


