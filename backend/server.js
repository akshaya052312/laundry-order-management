const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Hardcoded garment prices
const GARMENT_PRICES = {
  Shirt: 50,
  Pants: 60,
  Saree: 120,
  Jacket: 150,
  Suit: 200,
};

// In-memory storage
const orders = [];

// POST /orders — Create a new order
app.post("/orders", (req, res) => {
  const { customerName, phone, garments } = req.body;

  if (!customerName || !phone || !garments || !Array.isArray(garments) || garments.length === 0) {
    return res.status(400).json({ error: "customerName, phone, and garments are required." });
  }

  const processedGarments = [];
  let totalBill = 0;

  for (const garment of garments) {
    const pricePerItem = GARMENT_PRICES[garment.type];
    if (pricePerItem === undefined) {
      return res.status(400).json({ error: `Unknown garment type: ${garment.type}` });
    }
    if (!garment.quantity || garment.quantity < 1) {
      return res.status(400).json({ error: `Invalid quantity for ${garment.type}` });
    }
    processedGarments.push({
      type: garment.type,
      quantity: garment.quantity,
      pricePerItem,
    });
    totalBill += garment.quantity * pricePerItem;
  }

  const order = {
    id: String(Date.now()),
    customerName,
    phone,
    garments: processedGarments,
    totalBill,
    status: "RECEIVED",
    createdAt: new Date().toISOString(),
  };

  orders.push(order);

  return res.status(201).json({
    id: order.id,
    totalBill: order.totalBill,
    status: order.status,
  });
});

// GET /orders — List all orders with optional filters
app.get("/orders", (req, res) => {
  let result = [...orders];

  if (req.query.status) {
    result = result.filter((o) => o.status === req.query.status);
  }

  if (req.query.name) {
    const searchName = req.query.name.toLowerCase();
    result = result.filter((o) => o.customerName.toLowerCase().includes(searchName));
  }

  if (req.query.phone) {
    result = result.filter((o) => o.phone === req.query.phone);
  }

  return res.json(result);
});

// GET /orders/:id — Get a single order
app.get("/orders/:id", (req, res) => {
  const order = orders.find((o) => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }
  return res.json(order);
});

// PATCH /orders/:id/status — Update order status
app.patch("/orders/:id/status", (req, res) => {
  const { status } = req.body;
  const allowedStatuses = ["RECEIVED", "PROCESSING", "READY", "DELIVERED"];

  if (!status || !allowedStatuses.includes(status)) {
    return res.status(400).json({
      error: `Invalid status. Must be one of: ${allowedStatuses.join(", ")}`,
    });
  }

  const order = orders.find((o) => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }

  order.status = status;
  return res.json(order);
});

// GET /dashboard — Dashboard statistics
app.get("/dashboard", (req, res) => {
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalBill, 0);
  const ordersByStatus = {
    RECEIVED: orders.filter((o) => o.status === "RECEIVED").length,
    PROCESSING: orders.filter((o) => o.status === "PROCESSING").length,
    READY: orders.filter((o) => o.status === "READY").length,
    DELIVERED: orders.filter((o) => o.status === "DELIVERED").length,
  };

  return res.json({ totalOrders, totalRevenue, ordersByStatus });
});

app.listen(PORT, () => {
  console.log(`Laundry backend running on http://localhost:${PORT}`);
});
