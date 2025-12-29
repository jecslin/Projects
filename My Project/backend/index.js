const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const multer = require('multer');
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// MySQL connection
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

// Storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const ext = file.originalname.split('.').pop();
    const safeName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    cb(null, safeName);
  }
});

const upload = multer({ storage: storage });

// -------------------------
// Signup Endpoint
// -------------------------
app.post("/signup", upload.single("Userpic"), (req, res) => {
  const { Username, Email, Password, Phone } = req.body;

  if (!Username || !Email || !Password || !Phone) {
    return res.status(400).send({ success: false, message: "Missing fields" });
  }

  const Userpic = req.file ? req.file.filename : null;
  const sql = "INSERT INTO users (Username, Email, Password, Phone, Userpic) VALUES (?, ?, ?, ?, ?)";

  db.query(sql, [Username, Email, Password, Phone, Userpic], (err, result) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(409).send({ success: false, message: "Username or Email already exists" });
      }
      return res.status(500).send({ success: false, message: "Signup failed", error: err.message });
    }

    res.send({ success: true, message: "User registered successfully", id: result.insertId, uploadedImage: Userpic });
  });
});

// -------------------------
// Login Endpoint
// -------------------------
app.post("/login", (req, res) => {
  const { Email, Password } = req.body;
  const sql = "SELECT * FROM users WHERE Email = ? AND Password = ?";

  db.query(sql, [Email, Password], (err, results) => {
    if (err) return res.status(500).send({ success: false, message: "DB error" });
    if (results.length === 0) return res.send({ success: false, message: "No user found or invalid password" });

    const user = results[0];
    delete user.Password;
    res.send({ success: true, message: "Login successful", user });
  });
});

// -------------------------
// Get User By ID
// -------------------------
app.get("/api/users/:id", (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const sql = `SELECT id, Username, Email, Userpic, created_at, Phone FROM users WHERE id = ?`;

  db.query(sql, [userId], (err, results) => {
    if (err) return res.status(500).send({ success: false, message: "Database error" });
    if (results.length === 0) return res.status(404).send({ success: false, message: "User not found" });

    res.send({ success: true, user: results[0] });
  });
});

// -------------------------
// Create Order
// -------------------------
app.post("/api/orders/create", (req, res) => {
  const { user_id, order_name, product_image, total_amount, shipping_address } = req.body;
  if (!user_id || !order_name || !product_image || total_amount === undefined || !shipping_address) {
    return res.status(400).send({ success: false, message: "Missing required order details." });
  }

  const sql = `
    INSERT INTO orders 
      (user_id, order_name, product_image, total_amount, shipping_address, status, order_date)
    VALUES (?, ?, ?, ?, ?, 'Pending', NOW())
  `;
  const values = [user_id, order_name, product_image, total_amount, shipping_address];

  db.query(sql, values, (err, result) => {
    if (err) return res.status(500).send({ success: false, message: "Failed to place order.", error: err.message });
    res.status(201).send({ success: true, message: "Order placed successfully!", orderId: result.insertId });
  });
});

// -------------------------
// Get Orders for User
// -------------------------
app.get("/api/orders/user/:id", (req, res) => {
  const userId = req.params.id;
  const query = `
    SELECT 
      order_id AS _id,
      total_amount AS total,
      status,
      order_date AS createdAt,
      shipping_address,
      order_name,
      product_image
    FROM orders
    WHERE user_id = ?
    ORDER BY order_date DESC
  `;

  db.query(query, [userId], (err, results) => {
    if (err) return res.status(500).json({ success: false, error: err.message });
    res.json({ success: true, orders: results });
  });
});

// -------------------------
// Admin: Get all users
// -------------------------
app.get('/api/admin/users', (req, res) => {
  const query = "SELECT id, Username, Email, Phone, created_at FROM users";
  db.query(query, (err, results) => {
    if (err) return res.json({ success: false, message: "Failed to fetch users" });
    res.json({ success: true, users: results });
  });
});

// -------------------------
// Admin: Get all orders
// -------------------------
app.get("/api/admin/orders", (req, res) => {
  const sql = `
    SELECT 
      o.order_id, 
      u.Username AS customer, 
      o.total_amount, 
      o.status, 
      o.order_date,
      o.shipping_address,
      o.order_name,
      o.product_image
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
// Update user profile (with avatar & password)
// -------------------------
app.put("/api/users/:id", upload.single("Userpic"), (req, res) => {
  const userId = req.params.id;
  const { Username, Email, Phone, currentPassword, newPassword } = req.body;

  if (!Username || !Email || !Phone) {
    return res.status(400).json({ success: false, message: "Missing fields" });
  }

  // Step 1: If password change requested, verify current password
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

    db.query(sql, values, (err, result) => {
      if (err) return res.status(500).json({ success: false, message: "Failed to update user", error: err.message });

      // Return updated user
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
      if (err) return res.status(500).json({ success: false, message: "DB error", error: err.message });
      if (results.length === 0) return res.status(404).json({ success: false, message: "User not found" });

      const dbPassword = results[0].Password;
      if (dbPassword !== currentPassword) {
        return res.status(400).json({ success: false, message: "Current password is incorrect" });
      }

      proceedUpdate();
    });
  } else {
    proceedUpdate();
  }
});

// -------------------------
// Start Server
// -------------------------
const PORT = 8070;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
