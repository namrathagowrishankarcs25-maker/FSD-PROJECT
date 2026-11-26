const express = require("express");
const db = require("./database");

const app = express();

app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("MedRelief Backend Running😉😁");
});

// Equipment Route
app.get("/equipment", (req, res) => {
  const equipment = [
    {
      id: 1,
      title: "Wheelchair",
      condition: "Like New"
    },
    {
      id: 2,
      title: "Oxygen Concentrator",
      condition: "Good"
    }
  ];

  res.json(equipment);
});

// Register User
app.post("/register", (req, res) => {

  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }

  const sql =
    "INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)";

  db.query(
    sql,
    [name, email, password, role],
    (err, result) => {

      if (err) {
  console.log("MYSQL ERROR:", err);

  return res.status(500).json({
    error: err.message
  });
}

      res.json({
        message: "User Registered Successfully"
      });
    }
  );
});

// Get All Users
app.get("/users", (req, res) => {

  db.query(
    "SELECT * FROM users",
    (err, results) => {

      if (err) {
        return res.status(500).json({
          message: "Error fetching users"
        });
      }

      res.json(results);
    }
  );

});

app.post("/login", (req, res) => {

  const { email, password } = req.body;

  const sql =
    "SELECT * FROM users WHERE email = ? AND password = ?";

  db.query(
    sql,
    [email, password],
    (err, results) => {

      if (err) {
        return res.status(500).json({
          message: "Database Error"
        });
      }

      if (results.length === 0) {
        return res.status(401).json({
          message: "Invalid Email or Password"
        });
      }

      res.json({
        message: "Login Successful",
        user: results[0]
      });

    }
  );
});

// Start Server
app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});