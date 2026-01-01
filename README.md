# Fastamoni Donation API

A web service built using **Node.js** that allows users to create accounts, manage wallets, make donations to other users, and track transactions. This API is designed to be **deployed to Render** and can be consumed from any client (web, mobile, or other services).

---

## Table of Contents

- [Features](#features)  
- [Deployment](#deployment)  
- [API Endpoints](#api-endpoints)  
- [Pagination](#pagination)  
- [Security](#security)  
- [Load Testing](#load-testing)  
- [Success Criteria](#success-criteria)  
- [Technologies](#technologies)  
- [About](#about)  

---

## Features

This service provides the following functionality:

- **User Management**
  - Create an account with basic user information
  - Login functionality
  - Create a transaction PIN

- **Wallet**
  - Users have a wallet to manage their funds
  - Track balance and transactions

- **Donations**
  - Create a donation to a fellow user (beneficiary)
  - View the number of donations made
  - Special thank-you message (email or SMS) for users making two or more donations
  - Retrieve all donations made within a given period
  - View a single donation made to a specific beneficiary
  - Retrieve transactions related to a donation

- **Documentation**
  - Clear API documentation with expected responses for each endpoint

- **Pagination**
  - Retrieve large sets of resources in pages for efficient querying

---

## Deployment

This project is deployed on **[Render.com](https://render.com)**.

- Clone the repository:  
  ```bash
  git clone <repository-url>
Install dependencies:

bash
Copy code
npm install
Configure environment variables in .env (e.g., MongoDB URI, JWT secret).

Run the server locally:

bash
Copy code
npm start
Run load tests:

bash
Copy code
npm run test:load
API Endpoints
User
POST /auth/register – Register a new user

POST /auth/login – Login a user

POST /auth/create-pin – Create a transaction PIN

Wallet
GET /wallet – Retrieve wallet details

POST /wallet/deposit – Deposit funds into wallet

POST /wallet/withdraw – Withdraw funds from wallet

Donations
POST /donations – Create a donation

GET /donations/count – Check total donations made

GET /donations/period – Get donations within a specific period
Query/Body Parameters: from, to (UTC-compliant ISO dates)

GET /donations/:id – View a single donation

GET /donations/transactions/:donationId – View donation transactions

Pagination
All endpoints returning lists of resources support pagination using query parameters:

?page=<number> – Page number

?limit=<number> – Items per page

Example:

http
Copy code
GET /donations/period?page=2&limit=10
Security
SQL Injection Protection – Not applicable for MongoDB, but all queries are sanitized

Mongo Injection Protection – express-mongo-sanitize is used

Additional Security Improvement (Bonus):

HTTP headers secured with helmet

Rate limiting with express-rate-limit

Input validation for all endpoints

All dates are UTC-compliant

Transactions and wallet operations are atomic and idempotent

Racing conditions are mitigated where necessary

Load Testing
Load testing implemented using Artillery

Command:

bash
Copy code
npm run test:load
Configured to:

Test all endpoints under at least 100 RPS for 30 seconds

Ensure p99 response time < 50ms

Support multiple test users and JWTs

Randomized donations and beneficiaries

Success Criteria
The system meets the following success criteria:

Load testing can be executed via npm run test:load

Database actions are atomic

Financial transactions are idempotent

Dates are UTC-compliant

Race conditions are mitigated

API responds under high load (<50ms p99) at 100 RPS

Technologies
Node.js

Express.js

MongoDB (hosted on Railway)

Artillery (load testing)

Helmet (security headers)

express-mongo-sanitize (input sanitization)

cors (cross-origin resource sharing)










