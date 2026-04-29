const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Blood Donation Backend Running");
});

/* ================= AUTH (NEW) ================= */

/* Signup */
app.post("/signup", (req, res) => {
  const { username, password } = req.body;

  console.log("👉 SIGNUP HIT");
  console.log("DATA:", username, password);

  const sql = "INSERT INTO users (username, password) VALUES (?, ?)";

  db.query(sql, [username, password], (err) => {
    if (err) {
      console.log("❌ SIGNUP ERROR:", err);
      res.send("Signup failed");
    } else {
      console.log("✅ USER INSERTED");
      res.send("User registered");
    }
  });
});
/* Login */
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const sql =
    "SELECT * FROM users WHERE username = ? AND password = ?";

  db.query(sql, [username, password], (err, result) => {
    if (err) {
      console.log("LOGIN ERROR:", err);
      res.send("Login error");
    } else if (result.length > 0) {
      res.json({ success: true });
    } else {
      res.json({ success: false });
    }
  });
});

/* ================= DONORS ================= */

/* Register Donor */
app.post("/register", (req, res) => {
  const { name, bloodGroup, city, phone } = req.body;

  const sql =
    "INSERT INTO donors (name, bloodGroup, city, phone) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, bloodGroup, city, phone], (err) => {
    if (err) {
      console.log("REGISTER ERROR:", err);
      res.send("Error saving donor");
    } else {
      res.send("Donor Registered Successfully");
    }
  });
});

/* Show All Donors */
app.get("/donors", (req, res) => {
  db.query("SELECT * FROM donors", (err, result) => {
    if (err) {
      console.log("FETCH ERROR:", err);
      res.send("Error fetching donors");
    } else {
      res.json(result);
    }
  });
});

/* Search Donors */
app.get("/search", (req, res) => {
  let { bloodGroup, city } = req.query;

  bloodGroup = (bloodGroup || "").trim();
  city = (city || "").trim();

  const sql = `
    SELECT * FROM donors
    WHERE LOWER(TRIM(bloodGroup)) LIKE LOWER(?)
    AND LOWER(TRIM(city)) LIKE LOWER(?)
    AND available = 'Yes'
  `;

  db.query(sql, [`%${bloodGroup}%`, `%${city}%`], (err, result) => {
    if (err) {
      console.log("SEARCH ERROR:", err);
      res.send("Search failed");
    } else {
      res.json(result);
    }
  });
});

/* Delete Donor */
app.delete("/delete/:id", (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM donors WHERE id = ?", [id], (err) => {
    if (err) {
      console.log("DELETE ERROR:", err);
      res.send("Delete failed");
    } else {
      res.send("Donor Deleted");
    }
  });
});

/* Update Availability */
app.put("/availability/:id", (req, res) => {
  const id = req.params.id;
  const { available } = req.body;

  db.query(
    "UPDATE donors SET available = ? WHERE id = ?",
    [available, id],
    (err) => {
      if (err) {
        console.log("UPDATE ERROR:", err);
        res.send("Update failed");
      } else {
        res.send("Availability Updated");
      }
    }
  );
});

/* ================= REQUEST ================= */

/* Create Blood Request */
app.post("/request", (req, res) => {
  const { patient_name, bloodGroup, city, units_needed } = req.body;

  const sql =
    "INSERT INTO requests (patient_name, bloodGroup, city, units_needed) VALUES (?, ?, ?, ?)";

  db.query(sql, [patient_name, bloodGroup, city, units_needed], (err) => {
    if (err) {
      console.log("REQUEST ERROR:", err);
      res.send("Request failed");
    } else {
      res.send("Blood Request Submitted");
    }
  });
});

/* Show All Requests */
app.get("/requests", (req, res) => {
  db.query("SELECT * FROM requests", (err, result) => {
    if (err) {
      console.log("REQUEST FETCH ERROR:", err);
      res.send("Error fetching requests");
    } else {
      res.json(result);
    }
  });
});

/* ================= SERVER ================= */

app.listen(5000, () => {
  console.log("Server running on port 5000");
});