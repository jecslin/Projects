// backend/server.js
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const multer = require("multer");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// -------------------------
// MySQL connection
// -------------------------
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "bitehub",
});

db.connect((err) => {
  if (err) throw err;
  console.log("MySQL connected");
});

// -------------------------
// Multer Storage
// -------------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const ext = file.originalname.split(".").pop();
    const safeName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    cb(null, safeName);
  },
});

const upload = multer({ storage: storage });

// -------------------------
// USERS ENDPOINTS
// -------------------------

// Signup
app.post("/signup", upload.single("Userpic"), (req, res) => {
  const { Username, Email, Password, Phone } = req.body;
  if (!Username || !Email || !Password || !Phone) {
    return res.status(400).json({ success: false, message: "Missing fields" });
  }
  const Userpic = req.file ? req.file.filename : null;
  const sql = "INSERT INTO users (Username, Email, Password, Phone, Userpic) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [Username, Email, Password, Phone, Userpic], (err, result) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({ success: false, message: "Username or Email already exists" });
      }
      return res.status(500).json({ success: false, message: "Signup failed", error: err.message });
    }
    res.json({ success: true, message: "User registered successfully", id: result.insertId, uploadedImage: Userpic });
  });
});

// Login
app.post("/login", (req, res) => {
  const { Email, Password } = req.body;
  const sql = "SELECT * FROM users WHERE Email = ? AND Password = ?";
  db.query(sql, [Email, Password], (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "DB error" });
    if (results.length === 0) return res.json({ success: false, message: "No user found or invalid password" });

    const user = results[0];
    delete user.Password;
    res.json({ success: true, message: "Login successful", user });
  });
});

// Get user by ID
app.get("/api/users/:id", (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const sql = "SELECT id, Username, Email, Userpic, created_at, Phone FROM users WHERE id = ?";
  db.query(sql, [userId], (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "DB error" });
    if (results.length === 0) return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, user: results[0] });
  });
});

// Update user
app.put("/api/users/:id", upload.single("Userpic"), (req, res) => {
  const userId = req.params.id;
  const { Username, Email, Phone, currentPassword, newPassword } = req.body;

  if (!Username || !Email || !Phone) return res.status(400).json({ success: false, message: "Missing fields" });

  const proceedUpdate = () => {
    let sql = "UPDATE users SET Username = ?, Email = ?, Phone = ?";
    const values = [Username, Email, Phone];

    if (req.file) {
      sql += ", Userpic = ?";
      values.push(req.file.filename);
    }
    if (newPassword) {
      sql += ", Password = ?";
      values.push(newPassword);
    }
    sql += " WHERE id = ?";
    values.push(userId);

    db.query(sql, values, (err) => {
      if (err) return res.status(500).json({ success: false, message: "Update failed", error: err.message });
      const getUserSql = "SELECT id, Username, Email, Phone, Userpic, created_at FROM users WHERE id = ?";
      db.query(getUserSql, [userId], (err2, results) => {
        if (err2) return res.status(500).json({ success: false, message: "Failed to fetch updated user" });
        res.json({ success: true, user: results[0] });
      });
    });
  };

  if (currentPassword && newPassword) {
    const checkSql = "SELECT Password FROM users WHERE id = ?";
    db.query(checkSql, [userId], (err, results) => {
      if (err) return res.status(500).json({ success: false, message: "DB error" });
      if (results.length === 0) return res.status(404).json({ success: false, message: "User not found" });
      if (results[0].Password !== currentPassword) return res.status(400).json({ success: false, message: "Current password incorrect" });
      proceedUpdate();
    });
  } else {
    proceedUpdate();
  }
});

// Admin: Get all users
app.get("/api/admin/users", (req, res) => {
  const sql = "SELECT id, Username, Email, Phone, created_at FROM users";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "Failed to fetch users" });
    res.json({ success: true, users: results });
  });
});

// -------------------------
// ORDERS ENDPOINTS
// -------------------------

// Create Order
app.post("/api/orders/create", (req, res) => {
  const { user_id, order_name, product_image, total_amount, shipping_address } = req.body;
  if (!user_id || !order_name || !product_image || total_amount === undefined || !shipping_address)
    return res.status(400).json({ success: false, message: "Missing required order details" });

  const sql = `
    INSERT INTO orders (user_id, order_name, product_image, total_amount, shipping_address, status, order_date)
    VALUES (?, ?, ?, ?, ?, 'Pending', NOW())
  `;
  db.query(sql, [user_id, order_name, product_image, total_amount, shipping_address], (err, result) => {
    if (err) return res.status(500).json({ success: false, message: "Failed to place order", error: err.message });
    res.status(201).json({ success: true, message: "Order placed successfully", orderId: result.insertId });
  });
});

// Get orders for user
app.get("/api/orders/user/:id", (req, res) => {
  const userId = req.params.id;
  const sql = `
    SELECT order_id AS _id, order_name, product_image, total_amount AS total, shipping_address, status, order_date AS createdAt
    FROM orders
    WHERE user_id = ?
    ORDER BY order_date DESC
  `;
  db.query(sql, [userId], (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "DB error", error: err.message });
    res.json({ success: true, orders: results });
  });
});

// Admin: Get all orders
app.get("/api/admin/orders", (req, res) => {
  const sql = `
    SELECT o.order_id, u.Username AS customer, o.order_name, o.product_image, o.total_amount, o.shipping_address, o.status, o.order_date
    FROM orders o
    JOIN users u ON o.user_id = u.id
    ORDER BY o.order_date DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "Failed to fetch orders" });
    res.json({ success: true, orders: results });
  });
});

// -------------------------
// CART ENDPOINTS
// -------------------------

// Get cart for user
app.get("/api/cart/:userId", (req, res) => {
  const userId = req.params.userId;
  const sql = "SELECT * FROM cart WHERE user_id = ?";
  db.query(sql, [userId], (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "DB error", error: err.message });
    res.json({ success: true, cart: results });
  });
});

// Add item to cart (allow multiple entries for same product)
app.post("/api/cart", (req, res) => {
  console.log("Cart POST Body:", req.body); // <- Debug

  const { user_id, product_id, product_name, product_image, price, quantity } = req.body;

  if (!user_id || !product_id || !product_name || !price) {
    return res.status(400).json({ success: false, message: "Missing required fields" });
  }

  const sql = `
    INSERT INTO cart (user_id, product_id, product_name, product_image, price, quantity)
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  db.query(sql, [user_id, product_id, product_name, product_image, price, quantity || 1], (err, result) => {
    if (err) {
      console.error("MySQL Insert Error:", err); // <- Debug
      return res.status(500).json({ success: false, message: "DB error", error: err.message });
    }
    res.json({ success: true, message: "Item added to cart", cart_id: result.insertId });
  });
});


// Update cart quantity
app.put("/api/cart/:cartId", (req, res) => {
  const cartId = req.params.cartId;
  const { quantity } = req.body;
  if (quantity === undefined) return res.status(400).json({ success: false, message: "Quantity required" });

  const sql = "UPDATE cart SET quantity = ? WHERE cart_id = ?";
  db.query(sql, [quantity, cartId], (err) => {
    if (err) return res.status(500).json({ success: false, message: "DB error", error: err.message });
    res.json({ success: true, message: "Quantity updated" });
  });
});

// Remove cart item
app.delete("/api/cart/:cartId", (req, res) => {
  const cartId = req.params.cartId;
  const sql = "DELETE FROM cart WHERE cart_id = ?";
  db.query(sql, [cartId], (err) => {
    if (err) return res.status(500).json({ success: false, message: "DB error", error: err.message });
    res.json({ success: true, message: "Item removed from cart" });
  });
});

// Clear entire cart
app.delete("/api/cart/user/:userId", (req, res) => {
  const userId = req.params.userId;
  const sql = "DELETE FROM cart WHERE user_id = ?";
  db.query(sql, [userId], (err) => {
    if (err) return res.status(500).json({ success: false, message: "DB error", error: err.message });
    res.json({ success: true, message: "Cart cleared" });
  });
});

// -------------------------
// TRANSACTIONS ENDPOINT
// -------------------------

app.post("/api/transactions/create", (req, res) => {
  const { user_id, username, product_name, total_amount } = req.body;

  if (!user_id || total_amount === undefined)
    return res.status(400).json({ success: false, message: "Missing user_id or total_amount" });

  const sql = `
    INSERT INTO transactions (user_id, username, product_name, total_amount)
    VALUES (?, ?, ?, ?)
  `;
  db.query(sql, [user_id, username || "Unknown", product_name || "Unknown", total_amount], (err, result) => {
    if (err) return res.status(500).json({ success: false, message: "Failed to record transaction", error: err.message });
    res.status(201).json({ success: true, message: "Transaction recorded", transactionId: result.insertId });
  });
});


//Get trasaction

// Admin: Get all transactions
app.get("/api/admin/transactions", (req, res) => {
  const sql = `
    SELECT t.transaction_id, t.user_id, u.Username AS username, t.product_name, t.total_amount, t.created_at
    FROM transactions t
    LEFT JOIN users u ON t.user_id = u.id
    ORDER BY t.created_at DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "Failed to fetch transactions", error: err.message });
    res.json({ success: true, transactions: results });
  });
});


// -------------------------
// Start Server
// -------------------------
const PORT = 8070;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
