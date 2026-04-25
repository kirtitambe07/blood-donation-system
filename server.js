const express = require("express");
const db = require("./db");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Blood Donation Backend Running");
});

/* Register Donor */
app.post("/register", (req, res) => {
  const { name, bloodGroup, city, phone } = req.body;

  const sql =
    "INSERT INTO donors (name, bloodGroup, city, phone) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, bloodGroup, city, phone], (err, result) => {
    if (err) {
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
      res.send("Error fetching donors");
    } else {
      res.json(result);
    }
  });
});

/* Search Donors */
app.get("/search", (req, res) => {
  const { bloodGroup, city } = req.query;

  const sql =
    "SELECT * FROM donors WHERE bloodGroup = ? AND city = ? AND available = 'Yes'";

  db.query(sql, [bloodGroup, city], (err, result) => {
    if (err) {
      res.send("Search failed");
    } else {
      res.json(result);
    }
  });
});

/* Update Availability */
app.put("/availability/:id", (req, res) => {
  const id = req.params.id;
  const { available } = req.body;

  const sql = "UPDATE donors SET available = ? WHERE donor_id = ?";

  db.query(sql, [available, id], (err, result) => {
    if (err) {
      res.send("Update failed");
    } else {
      res.send("Availability Updated");
    }
  });
});

/* Create Blood Request */
app.post("/request", (req, res) => {
  const { patient_name, bloodGroup, city, units_needed } = req.body;

  const sql =
    "INSERT INTO requests (patient_name, bloodGroup, city, units_needed) VALUES (?, ?, ?, ?)";

  db.query(sql, [patient_name, bloodGroup, city, units_needed], (err, result) => {
    if (err) {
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
      res.send("Error fetching requests");
    } else {
      res.json(result);
    }
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});