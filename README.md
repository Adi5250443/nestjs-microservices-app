# Microservice-based Application

A full-stack application demonstrating **NestJS microservices** (Product & Order management) with a **Next.js + TypeScript** frontend featuring a dynamic JSON-driven signup form.

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (Next.js)                    │
│                     :3000                                │
└─────────────────────┬──────────────────────────────────-┘
                      │ REST API calls
          ┌───────────┴────────────┐
          ▼                        ▼
┌──────────────────┐    ┌───────────────────┐
│  Product Service │    │   Order Service   │
│  (NestJS) :3001  │◄───│  (NestJS) :3002   │
└──────────────────┘    └───────────────────┘
  In-memory store         Calls Product Service
                          for product details
                          & stock management
```

**Services:**
- **Product Service** (`port 3001`) — Manages product catalog with full CRUD
- **Order Service** (`port 3002`) — Manages orders; communicates with Product Service via HTTP to validate products, check stock, and reduce inventory on order creation
- **Frontend** (`port 3000`) — Next.js app with a dynamic, JSON-config-driven signup form

---

## Project Structure

```
microservices-app/
├── product-service/          # NestJS Product Microservice
│   ├── src/
│   │   ├── product/
│   │   │   ├── product.entity.ts    # Product interface/schema
│   │   │   ├── product.dto.ts       # Validation DTOs
│   │   │   ├── product.service.ts   # Business logic
│   │   │   ├── product.controller.ts
│   │   │   └── product.module.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── tsconfig.json
│   └── package.json
│
├── order-service/            # NestJS Order Microservice
│   ├── src/
│   │   ├── order/
│   │   │   ├── order.entity.ts      # Order interface/schema
│   │   │   ├── order.dto.ts         # Validation DTOs
│   │   │   ├── order.service.ts     # Business logic
│   │   │   ├── order.controller.ts
│   │   │   ├── order.module.ts
│   │   │   └── product.client.ts    # HTTP client → Product Service
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── tsconfig.json
│   └── package.json
│
├── frontend/                 # Next.js + TypeScript + MUI
│   ├── app/
│   │   ├── components/
│   │   │   ├── DynamicField.tsx     # Renders TEXT/RADIO/LIST/CHECKBOX
│   │   │   ├── JsonEditor.tsx       # Live JSON config editor
│   │   │   └── SignupForm.tsx       # react-hook-form based form
│   │   ├── types/
│   │   │   └── form.ts              # TypeScript interfaces
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── public/
│       └── form-fields.json         # Default field configuration
│
└── README.md
```

---

## Data Schemas

### Product Schema
```typescript
{
  id: string;           // UUID
  name: string;
  description: string;
  price: number;        // Must be >= 0
  stock: number;        // Available units
  category: string;     // e.g. "Electronics"
  sku: string;          // Unique stock-keeping unit
  isActive: boolean;    // Soft-delete support
  createdAt: Date;
  updatedAt: Date;
}
```

### Order Schema
```typescript
{
  id: string;           // UUID
  customerId: string;
  customerName: string;
  customerEmail: string;
  items: [{
    productId: string;
    productName: string;  // Snapshot from Product Service
    quantity: number;
    unitPrice: number;    // Snapshot at time of order
    subtotal: number;
  }];
  totalAmount: number;  // Auto-calculated
  status: 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  shippingAddress: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

---

## Prerequisites

- **Node.js** v18+ 
- **npm** v8+

---

## Running Locally

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd microservices-app
```

### 2. Start Product Service

```bash
cd product-service
npm install
npm start
# Runs on http://localhost:3001
```

### 3. Start Order Service (new terminal)

```bash
cd order-service
npm install
npm start
# Runs on http://localhost:3002
```

### 4. Start Frontend (new terminal)

```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:3000
```

---

## API Reference

### Product Service (`:3001`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | List all active products |
| GET | `/products/:id` | Get product by ID |
| POST | `/products` | Create new product |
| PUT | `/products/:id` | Update product |
| DELETE | `/products/:id` | Delete product |
| POST | `/products/batch` | Get multiple products by IDs |
| POST | `/products/:id/decrease-stock` | Decrease stock (internal) |

**Create Product Example:**
```json
POST /products
{
  "name": "Laptop Pro",
  "description": "High-performance laptop",
  "price": 1299.99,
  "stock": 50,
  "category": "Electronics",
  "sku": "LAP-001"
}
```

---

### Order Service (`:3002`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/orders` | List all orders |
| GET | `/orders?customerId=xxx` | Filter by customer |
| GET | `/orders/:id` | Get order by ID |
| POST | `/orders` | Create order (fetches products, validates stock) |
| PUT | `/orders/:id/status` | Update order status |
| DELETE | `/orders/:id` | Delete order |

**Create Order Example:**
```json
POST /orders
{
  "customerId": "cust-001",
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "shippingAddress": "123 Main St, City, Country",
  "items": [
    { "productId": "<product-id-from-product-service>", "quantity": 2 }
  ],
  "notes": "Please handle with care"
}
```

**Update Order Status:**
```json
PUT /orders/:id/status
{
  "status": "CONFIRMED"
}
```

---

## Inter-Service Communication

When creating an order, the Order Service:
1. Calls `POST /products/batch` on Product Service to fetch product details
2. Validates each product exists, is active, and has sufficient stock
3. Calculates totals using live product prices
4. Calls `POST /products/:id/decrease-stock` for each ordered item
5. Persists the order with a snapshot of product data

---

## Frontend Features

### Dynamic Form
- Form fields are **driven entirely by JSON configuration**
- Changing `fieldType` in the JSON editor instantly re-renders the field as a different component
- Supported field types: `TEXT`, `RADIO`, `LIST` (dropdown), `SELECT`, `CHECKBOX`

### Live JSON Editor
Click **"Edit Field Config (JSON)"** on the form page to modify the field schema in real time:

```json
[
  {
    "id": "fullName",
    "fieldType": "TEXT",       ← Change to "LIST" or "RADIO"
    "label": "Full Name",      ← Change label text
    "required": true,          ← Toggle required
    "defaultValue": "",
    "options": []              ← Add options for LIST/RADIO/CHECKBOX
  }
]
```

### Data Persistence
Submitted signups are stored in **localStorage** under the key `signups`.

---

## Environment Variables

### Order Service
| Variable | Default | Description |
|----------|---------|-------------|
| `PRODUCT_SERVICE_URL` | `http://localhost:3001` | Product service base URL |

---

## Quick Test Flow

```bash
# 1. Create a product
curl -X POST http://localhost:3001/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Item","description":"A test","price":29.99,"stock":10,"category":"Test","sku":"TEST-001"}'

# 2. Copy the product id from response, then create an order
curl -X POST http://localhost:3002/orders \
  -H "Content-Type: application/json" \
  -d '{"customerId":"c1","customerName":"Jane Doe","customerEmail":"jane@test.com","shippingAddress":"456 Oak Ave","items":[{"productId":"<PRODUCT_ID>","quantity":2}]}'

# 3. View all orders with product details
curl http://localhost:3002/orders

# 4. Check product stock was reduced
curl http://localhost:3001/products/<PRODUCT_ID>
```

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Backend Framework | NestJS 10 |
| Language | TypeScript |
| Service Communication | HTTP REST (axios) |
| Validation | class-validator + class-transformer |
| Storage | In-memory (easily swappable to DB) |
| Frontend Framework | Next.js 15 (App Router) |
| UI Library | Material UI (MUI) v5 |
| Form Handling | react-hook-form |
| Styling | MUI + Tailwind CSS |
