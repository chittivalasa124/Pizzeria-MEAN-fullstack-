const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Paths to JSON files
const pizzasPath = path.join(__dirname, "data", "pizza.json");
const ingredientsPath = path.join(__dirname, "data", "ingredients.json");

// Helper function to safely load JSON (removes BOM if present)
function readJSON(filePath) {
  let content = fs.readFileSync(filePath, "utf-8");
  content = content.replace(/^\uFEFF/, ""); // strip BOM if exists
  return JSON.parse(content);
}

// Welcome route
app.get("/", (req, res) => {
  res.send("🍕 Pizzeria API is running! Use /api/pizzas or /api/ingredients");
});

// API endpoints
app.get("/api/pizzas", (req, res) => {
  res.json(readJSON(pizzasPath));
});

app.get("/api/ingredients", (req, res) => {
  res.json(readJSON(ingredientsPath));
});

// Orders (in-memory for now)
let orders = [];

app.post("/api/orders", (req, res) => {
  const order = req.body;
  order.id = Date.now();
  orders.push(order);
  res.json({ message: "Order placed successfully!", order });
});

app.get("/api/orders", (req, res) => {
  res.json(orders);
});

// Start server
app.listen(PORT, () => {
  console.log(`🍕 Pizza server running at http://localhost:${PORT}`);
});
