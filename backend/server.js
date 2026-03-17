const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();

const app = express();

app.use(cors());
app.use(express.json());

// Create / Connect SQLite DB
const db = new sqlite3.Database("./database.db", (err) => {
  if (err) {
    console.log(err.message);
  } else {
    console.log("Connected to SQLite database");
  }
});

// Create Table
db.run(`
  CREATE TABLE IF NOT EXISTS appointments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    age INTEGER,
    gender TEXT,
    date TEXT,
    dentistName TEXT,
    clinicName TEXT
  )
`);

// Test Route
app.get("/", (req, res) => {
  res.send("Backend Server Running with SQLite");
});

// Create Appointment API
app.post("/api/appointments", (req, res) => {
  const { name, age, gender, date, dentistName, clinicName } = req.body;

  db.run(
    `INSERT INTO appointments (name, age, gender, date, dentistName, clinicName)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [name, age, gender, date, dentistName, clinicName],
    function (err) {
      if (err) {
        res.status(500).send(err.message);
      } else {
        res.send("Appointment Booked Successfully");
      }
    }
  );
});

// Get All Appointments
app.get("/api/appointments", (req, res) => {
  db.all(`SELECT * FROM appointments`, [], (err, rows) => {
    if (err) {
      res.status(500).send(err.message);
    } else {
      res.json(rows);
    }
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});