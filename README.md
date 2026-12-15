# StockSmart — Smart Inventory Management System

A full-stack MERN application designed to help small shop owners manage inventory, record stock movements, calculate GST, track profits and generate sales reports.

Developed for the **HSR Hi-Tech Solutions Campus Internship & Placement Drive — Practical Project-Based Assessment**.

## 1. Project Overview

StockSmart simplifies inventory and sales management through a secure, responsive and user-friendly web application.

The system implements weighted average inventory costing, GST-inclusive sales calculations, SKU checksum validation, owner-specific data isolation and concurrency-safe stock management.

## 2. Key Features

### Authentication and Security

- Shop owner registration and login
- JWT-based authentication
- Password hashing using bcrypt
- Protected frontend and backend routes
- Owner-specific data isolation
- Secure logout
- Environment-based configuration

### Inventory Management

- Create, view, update and delete products
- Automatic SKU generation
- SKU checksum validation
- Product search by name and SKU
- Category-based filtering
- Low-stock filtering
- Configurable low-stock thresholds
- Automatic deletion of associated movement records

### Stock Management

- Stock-in transactions
- Sales transactions
- Positive and negative stock adjustments
- Weighted average inventory costing
- Automatic inventory valuation
- Prevention of negative stock
- Concurrency-safe stock transactions
- Stock movement history
- Movement-type filtering

### Dashboard

- Total products
- Total available stock units
- Total inventory value
- Total profit
- Low-stock product count
- Units sold during the last seven IST calendar days
- Low-stock product alerts

### Sales Reporting

- Date-range filtering
- GST calculations
- Taxable revenue
- Cost of goods sold
- Profit calculations
- Total sales amount
- Indian currency formatting
- Indian Standard Time reporting

### User Interface

- Responsive Bootstrap interface
- Mobile-friendly navigation
- Loading indicators
- Validation messages
- Success and error notifications
- Responsive data tables

## 3. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| UI Framework | Bootstrap 5 |
| Icons | Bootstrap Icons |
| HTTP Client | Axios |
| Routing | React Router |
| Version Control | Git, GitHub |
| Development Environment | Visual Studio Code, Windows 11 |

## 4. System Architecture

```text
React Frontend
      |
      | HTTP / REST API
      | JWT Authentication
      |
Express.js Backend
      |
      | Controllers
      | Business Logic
      | Validation
      | Transaction Management
      |
Mongoose ODM
      |
MongoDB Atlas
```

The application follows a client-server architecture with separate frontend and backend components.

Business calculations and authorization checks are enforced on the backend rather than relying solely on frontend validation.

## 5. Project Structure

```text
StockSmart/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   └── package.json
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── test-cascade.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

## 6. Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- MongoDB Atlas account or a transaction-capable MongoDB replica set

### Clone the Repository

Clone this GitHub repository and open the StockSmart directory.

```bash
cd StockSmart
```

### Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server directory using `.env.example` as a reference.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=1d
```

Generate a secure JWT secret using:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Start the backend:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### Frontend Setup

Open a separate terminal.

```bash
cd client
npm install
```

Create a `.env` file inside the client directory.

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Register a new shop owner account to begin using the application.

### Production Build

```bash
cd client
npm run build
```

The production-ready frontend files are generated inside the `dist` directory.

## 7. Database Design

### User Collection

| Field | Description |
|---|---|
| name | User's name |
| shopName | Shop name |
| email | Unique email address |
| password | Hashed password |
| role | User role |
| createdAt | Creation timestamp |
| updatedAt | Modification timestamp |

### Product Collection

| Field | Description |
|---|---|
| name | Product name |
| sku | Validated stock keeping unit |
| category | Product category |
| sellingPrice | GST-inclusive selling price in paise |
| quantity | Available stock quantity |
| stockValue | Total inventory cost in paise |
| lowStockThreshold | Minimum stock alert threshold |
| owner | Associated shop owner |
| createdAt | Creation timestamp |
| updatedAt | Modification timestamp |

### Movement Collection

| Field | Description |
|---|---|
| product | Associated product |
| type | Stock in, sale or adjustment |
| quantity | Movement quantity |
| unitCost | Purchase cost per unit |
| unitPrice | Selling price per unit |
| taxable | Taxable sales amount |
| gst | GST amount |
| costRemoved | Inventory cost removed |
| profit | Profit from sale |
| note | Optional movement description |
| owner | Associated shop owner |
| createdAt | Creation timestamp |
| updatedAt | Modification timestamp |

All monetary values are stored as integer paise to avoid floating-point currency errors.

## 8. REST API Documentation

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register shop owner |
| POST | /api/auth/login | Authenticate user |
| GET | /api/auth/me | Retrieve authenticated user |

### Products

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/products | List owned products |
| POST | /api/products | Create product |
| GET | /api/products/:id | Retrieve product |
| PUT | /api/products/:id | Update product |
| DELETE | /api/products/:id | Delete product and movements |

Supported product query parameters:

- `search`
- `category`
- `lowStock`

### Stock Movements

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/products/:id/movements | Retrieve movement history |
| POST | /api/products/:id/movements | Record stock movement |

Movement history supports the `type` query parameter.

### Dashboard and Reports

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/dashboard/stats | Retrieve dashboard statistics |
| GET | /api/sales | Retrieve sales report |

Sales reports support `from` and `to` date parameters in YYYY-MM-DD format.

Protected endpoints require:

```http
Authorization: Bearer <JWT_TOKEN>
```

## 9. Business Logic

### 9.1 SKU Validation

SKU format:

```text
CAT-NNNN-C
```

| Category | Prefix | Category Key |
|---|---|---:|
| Electronics | ELE | 1 |
| Stationery | STA | 2 |
| Accessories | ACC | 3 |
| Other | OTH | 4 |

Checksum formula:

```text
Checksum = (d1 + 2*d2 + 3*d3 + 4*d4 + 5*k) mod 11
```

A checksum value of 10 is represented by X.

### 9.2 Weighted Average Costing

```text
Average Unit Cost = Stock Value / Available Quantity
```

For stock-in transactions:

```text
New Quantity = Current Quantity + Incoming Quantity

New Stock Value =
Current Stock Value + Incoming Quantity × Unit Cost
```

For sales:

```text
Cost Removed =
Round(Current Stock Value × Sold Quantity / Current Quantity)

New Stock Value = Current Stock Value - Cost Removed
```

### 9.3 GST Calculation

| Category | GST Rate |
|---|---:|
| Electronics | 18% |
| Stationery | 12% |
| Accessories | 18% |
| Other | 5% |

Selling prices are GST-inclusive.

```text
Line Total = Selling Price × Quantity

Taxable Amount =
Round(Line Total × 100 / (100 + GST Rate))

GST Amount = Line Total - Taxable Amount

Profit = Taxable Amount - Cost Removed
```

Monetary rounding uses integer arithmetic and round-half-up calculations.

### 9.4 Stock Adjustment Policy

Negative adjustments remove inventory value proportionally.

Positive adjustments add inventory value using the existing weighted average cost. If the product has no existing stock, positive adjustments add units at zero inventory cost.

This is an explicit implementation policy for stock adjustment valuation.

### 9.5 Concurrency Protection

Stock movements use MongoDB transactions with conditional product updates.

The product quantity, inventory value and movement history are updated within the same transaction.

When simultaneous sales compete for insufficient stock, only a valid transaction succeeds. The other request is rejected.

### 9.6 Low Stock Rule

A product is considered low stock when:

```text
Available Quantity < Low Stock Threshold
```

### 9.7 Date and Currency Formatting

- All monetary amounts are displayed using Indian currency formatting.
- Sales reporting uses Indian Standard Time (UTC+05:30).
- Date-range filters include the selected start and end calendar dates.
- Dashboard sales statistics use the last seven IST calendar days, including today.

## 10. Acceptance Testing

The following results were obtained during local development and testing.

### Test 1 — Weighted Average Costing and GST

| Operation | Quantity Remaining | Stock Value (Paise) |
|---|---:|---:|
| Stock in 10 units at 10000 paise | 10 | 100000 |
| Stock in 5 units at 13000 paise | 15 | 165000 |
| Sell 6 units at 15000 paise | 9 | 99000 |
| Stock in 3 units at 12200 paise | 12 | 135600 |

Sale calculation:

| Parameter | Actual Result (Paise) |
|---|---:|
| Line total | 90000 |
| Taxable amount | 76271 |
| GST | 13729 |
| Cost removed | 66000 |
| Profit | 10271 |

Result: **PASSED**

### Test 2 — Insufficient Stock

Attempted to sell 13 units when only 12 units were available.

The request was rejected with HTTP 400. Stock and movement history remained unchanged.

Result: **PASSED**

### Test 3 — Concurrent Sales

Two simultaneous requests attempted to sell five units from a product containing five available units.

Actual output:

```text
First request: HTTP 201
Second request: HTTP 400
Message: Insufficient stock
Final quantity: 0
Final stock value: 0
TEST: PASSED
```

Result: **PASSED**

### Test 4 — Owner Isolation

A separate shop owner attempted to access another owner's product.

Actual output:

```text
Own product count: 0
Unauthorized read: 404
Unauthorized update: 404
Unauthorized delete: 404
Unauthorized history: 404
Unauthorized sale: 404
ISOLATION TEST: PASSED
```

Result: **PASSED**

### Test 5 — Cascade Deletion

Actual database verification:

```text
Movements before deletion: 1
Delete status: 200
Product exists: false
Movements after deletion: 0
CASCADE DELETION TEST: PASSED
```

Result: **PASSED**

### Test 6 — SKU Validation

| SKU | Actual Result |
|---|---|
| ELE-0042-3 | true |
| STA-1907-2 | true |
| ACC-0008-3 | true |
| ELE-0016-X | true |
| ELE-0042-4 | false |
| STA-0042-3 | false |

Result: **PASSED**

### Test 7 — IST Date Boundary

Actual utility test output:

```text
UTC: 2026-12-