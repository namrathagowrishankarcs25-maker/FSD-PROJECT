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

  db.query(
    "SELECT * FROM equipment",
    (err, results) => {

      if (err) {
        return res.status(500).json({
          message: "Error fetching equipment"
        });
      }

      res.json(results);

    }
  );

});
app.post("/equipment", (req, res) => {

  const {
    title,
    category,
    item_condition,
    description,
    status
  } = req.body;

  const sql =
"INSERT INTO equipment(title, category, item_condition, description, status) VALUES(?,?,?,?,?)";

db.query(
  sql,
  [title, category, item_condition, description, status],
  (err, result) => {

    if (err) {
  console.log("EQUIPMENT ERROR:", err);

  return res.status(500).json({
    error: err.message
  });
}

    res.json({
      message:"Equipment Added Successfully"
    });

  }
);
});

app.get("/register", (req, res) => {
  res.send("Register API is Working");
});
// Register User
app.post("/register", (req, res) => {

  const { name, email, password, role, ngoCode } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }
  if (role === "ngo") {

  if (ngoCode !== "NGO2026") {

    return res.status(401).json({
      message: "Invalid NGO Secret Code"
    });

  }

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
//Donation Route
app.post("/donation", (req, res) => {

  const {
    donor_name,
    donor_email,
    equipment_id
  } = req.body;

  const sql =
  "INSERT INTO donations(donor_name, donor_email, equipment_id) VALUES(?,?,?)";

  db.query(
    sql,
    [donor_name, donor_email, equipment_id],
    (err, result) => {

      if (err) {

        console.log(err);

        return res.status(500).json({
          message: "Donation Failed"
        });

      }

      res.json({
        message: "Donation Added Successfully"
      });

    }
  );

});
app.get("/donations", (req, res) => {

  db.query(
    "SELECT * FROM donations",
    (err, results) => {

      if (err) {

        return res.status(500).json({
          message: "Error fetching donations"
        });

      }

      res.json(results);

    }
  );

});
// Request Approval Route
app.put("/approve/:id", (req, res) => {

  const requestId = req.params.id;

  const sql =
  "UPDATE requests SET status='Approved' WHERE id=?";

  db.query(
    sql,
    [requestId],
    (err, result) => {

      if (err) {

        return res.status(500).json({
          message: "Approval Failed"
        });

      }

      res.json({
        message: "Request Approved Successfully"
      });

    }
  );

});

app.get("/approve/:id", (req, res) => {

  const requestId = req.params.id;

  db.query(
    "UPDATE requests SET status='Approved' WHERE id=?",
    [requestId],
    (err, result) => {

      if (err) {
        return res.send(err);
      }

      res.send("Request Approved Successfully");

    }
  );

});
//Reject Request Route
app.get("/reject/:id", (req, res) => {

  const requestId = req.params.id;

  db.query(
    "UPDATE requests SET status='Rejected' WHERE id=?",
    [requestId],
    (err, result) => {

      if (err) {
        return res.send(err);
      }

      res.send("Request Rejected Successfully");

    }
  );

});
app.get("/dashboard", (req, res) => {

  db.query(
    "SELECT COUNT(*) AS totalUsers FROM users",
    (err, userResult) => {

      db.query(
        "SELECT COUNT(*) AS totalEquipment FROM equipment",
        (err, equipmentResult) => {

          db.query(
            "SELECT COUNT(*) AS totalRequests FROM requests",
            (err, requestResult) => {

              res.json({
                users: userResult[0].totalUsers,
                equipment: equipmentResult[0].totalEquipment,
                requests: requestResult[0].totalRequests
              });

            }
          );

        }
      );

    }
  );

});

// Start Server
app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});
