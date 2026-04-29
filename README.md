# 👔 LaundryPro — Mini Laundry Order Management System

A full-stack laundry order management system for dry cleaning stores. Built with **Node.js/Express** (backend) and **React** (frontend), using in-memory storage.

---

## 📁 Project Structure

```
laundry-order-management/
├── backend/             # Node.js + Express REST API
│   ├── server.js        # Express server with all endpoints
│   └── package.json
├── frontend/            # React application
│   ├── public/
│   └── src/
│       ├── App.js           # Main app with tab navigation & theme toggle
│       ├── App.css          # Complete styling (dark + light themes)
│       ├── CreateOrder.js   # Create new order form
│       ├── OrdersList.js    # Orders list with filters & status update
│       ├── Dashboard.js     # Dashboard statistics
│       └── index.js         # React entry point
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- npm (comes with Node.js)

### Installation & Setup

**1. Clone / navigate to the project directory:**

```bash
cd laundry-order-management
```

**2. Install backend dependencies:**

```bash
cd backend
npm install
```

**3. Install frontend dependencies:**

```bash
cd ../frontend
npm install
```

### Running the Application

**Start the backend server (port 5000):**

```bash
cd backend
node server.js
```

**Start the frontend dev server (port 3000) — in a new terminal:**

```bash
cd frontend
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ⚙️ Backend API

**Base URL:** `http://localhost:5000`

### Garment Prices (Hardcoded)

| Garment | Price (₹) |
|---------|-----------|
| Shirt   | 50        |
| Pants   | 60        |
| Saree   | 120       |
| Jacket  | 150       |
| Suit    | 200       |

### Order Object Structure

```json
{
  "id": "1714400000000",
  "customerName": "John Doe",
  "phone": "9876543210",
  "garments": [
    { "type": "Shirt", "quantity": 2, "pricePerItem": 50 }
  ],
  "totalBill": 100,
  "status": "RECEIVED",
  "createdAt": "2026-04-29T06:30:00.000Z"
}
```

### Endpoints

#### `POST /orders` — Create a new order

**Request Body:**
```json
{
  "customerName": "John Doe",
  "phone": "9876543210",
  "garments": [
    { "type": "Shirt", "quantity": 2 },
    { "type": "Pants", "quantity": 1 }
  ]
}
```

**Response (201):**
```json
{
  "id": "1714400000000",
  "totalBill": 160,
  "status": "RECEIVED"
}
```

---

#### `GET /orders` — List all orders

**Query Parameters (optional):**
| Parameter | Description                  |
|-----------|------------------------------|
| `status`  | Filter by status             |
| `name`    | Search by customer name      |
| `phone`   | Filter by phone number       |

**Example:** `GET /orders?status=RECEIVED&name=john`

---

#### `GET /orders/:id` — Get single order by ID

**Response (200):** Full order object  
**Response (404):** `{ "error": "Order not found" }`

---

#### `PATCH /orders/:id/status` — Update order status

**Request Body:**
```json
{
  "status": "PROCESSING"
}
```

**Valid statuses:** `RECEIVED` | `PROCESSING` | `READY` | `DELIVERED`

---

#### `GET /dashboard` — Dashboard statistics

**Response (200):**
```json
{
  "totalOrders": 5,
  "totalRevenue": 730,
  "ordersByStatus": {
    "RECEIVED": 2,
    "PROCESSING": 1,
    "READY": 1,
    "DELIVERED": 1
  }
}
```

---

## 🖥️ Frontend Features

### 📝 Create Order
- Enter customer name and phone number
- Select garment type and quantity, add multiple garments
- Remove individual garments before submitting
- View order confirmation with ID, total bill, and status

### 📋 Orders List
- View all orders in a table format
- Filter by status (dropdown)
- Search by customer name
- Update order status inline

### 📊 Dashboard
- Total Orders count
- Total Revenue
- Count of orders by each status (Received, Processing, Ready, Delivered)

### 🌗 Dark / Light Mode
- Toggle between dark and light themes
- Preference saved in `localStorage`

---

## 🛠️ Tech Stack

| Layer    | Technology          |
|----------|---------------------|
| Backend  | Node.js, Express    |
| Frontend | React (CRA)        |
| Storage  | In-memory (JS array)|
| Styling  | Vanilla CSS         |

---

## 📝 Notes

- **Storage is in-memory** — all data resets when the backend server restarts.
- The backend runs on port **5000** and the frontend on port **3000**.
- CORS is enabled on the backend to allow frontend requests.
