# 💰 Finance Data Processing Backend

## 📌 Overview

This project is a backend system for managing financial records with **role-based access control** and **dashboard analytics**.

It is designed to demonstrate backend architecture, API design, data handling, and access control mechanisms in a clean and scalable way.

---

## ⚙️ Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication
* Joi (Validation)

---

## 🚀 Features

### 🔐 Authentication & Authorization

* User registration and login using JWT
* Role-based access control (RBAC)
* Protected routes with middleware

---

### 👤 User Management (Admin Only)

* View all users
* Update user roles (viewer → analyst → admin)
* Activate / deactivate users

---

### 💰 Financial Records Management

* Create, update, delete financial records (Admin only)
* View records with filtering (Admin & Analyst)
* Filters:

  * Type (income/expense)
  * Category
  * Date range

---

### 📊 Dashboard APIs

* Total income
* Total expenses
* Net balance
* Category-wise breakdown
* Recent transactions
* Monthly trends

---

### 🔐 Role-Based Data Access

* Admin → Access all records
* Analyst → Access only their own records
* Viewer → No access to records

---

### 📄 Pagination

* Paginated record listing
* Query params: `page`, `limit`

---

### ✅ Validation & Error Handling

* Input validation using Joi
* Centralized error handling helper

---

## 🧠 System Design Decisions

* Users are assigned **viewer role by default** to prevent privilege escalation
* Admin user is **seeded using environment variables**
* Role-based filtering ensures **data isolation**
* Aggregation pipelines are used for **efficient analytics**

---

## ⚠️ Assumptions

* Each financial record belongs to a single user
* System is designed for a single organization
* Only admins manage user roles and status

---

## 🔑 Roles & Permissions

| Role    | Permissions                               |
| ------- | ----------------------------------------- |
| Viewer  | No access to records                      |
| Analyst | View own records + summaries              |
| Admin   | Full access (users + records + summaries) |

---

## 📡 API Endpoints

### 🔐 Auth

* `POST /api/auth/register`
* `POST /api/auth/login`

---

### 👤 Users (Admin Only)

* `GET /api/users`
* `PATCH /api/users/:id/role`
* `PATCH /api/users/:id/status`

---

### 💰 Records

* `GET /api/records`
* `POST /api/records`
* `PUT /api/records/:id`
* `DELETE /api/records/:id`

---

### 📊 Summary

* `GET /api/summary`
* `GET /api/summary/category`
* `GET /api/summary/recent`
* `GET /api/summary/trends`

---

## 🧪 Example Request

### Create Record

```json
{
  "amount": 500,
  "type": "income",
  "category": "salary",
  "note": "monthly salary"
}
```

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-link>
cd finance-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret
ADMIN_EMAIL=admin@test.com
ADMIN_PASSWORD=123456
```

### 4. Run the server

```bash
npm run dev
```

---

## 🔥 Future Improvements

* API rate limiting
* Advanced analytics
* Unit and integration tests
* Frontend dashboard integration

---

## 📌 Conclusion

This project demonstrates a structured backend system with proper separation of concerns, role-based access control, and data processing capabilities suitable for a finance dashboard application.

---
