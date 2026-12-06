require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./database");

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const app = express();
const http = require("http");
const WebSocket = require("ws");
const server = http.createServer(app);
const wss = new WebSocket.Server({
  server,
  path: "/gemini-live",
});


wss.on("connection", (clientSocket) => {
  console.log("Frontend connected to MedRelief AI");

  clientSocket.on("message", async (data) => {
    try {
      const message = JSON.parse(data.toString());

      if (message.type !== "text" || !message.text?.trim()) {
        return;
      }

      const stream = await ai.models.generateContentStream({
        model: "gemini-3.5-flash-lite",
        contents: message.text,
        config: {
          systemInstruction:
            "You are MedRelief AI. Help users with medical equipment donations and requests. Be friendly and helpful. Do not diagnose medical conditions or prescribe treatment.",
        },
      });

      for await (const chunk of stream) {
        if (
          chunk.text &&
          clientSocket.readyState === WebSocket.OPEN
        ) {
          clientSocket.send(
            JSON.stringify({
              type: "response",
              text: chunk.text,
            })
          );
        }
      }

      if (clientSocket.readyState === WebSocket.OPEN) {
        clientSocket.send(
          JSON.stringify({ type: "done" })
        );
      }

    } catch (error) {
      console.error("Gemini error:", error);

      if (clientSocket.readyState === WebSocket.OPEN) {
        clientSocket.send(
          JSON.stringify({
            type: "error",
            text: "Sorry, something went wrong. Please try again.",
          })
        );
      }
    }
  });

  clientSocket.on("close", () => {
    console.log("Frontend disconnected from MedRelief AI");
  });
});

app.use(cors());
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
    "UPDATE requests SET status = 'Approved' WHERE id = ?";

  db.query(sql, [requestId], (err, result) => {
    if (err) {
      console.error("Approval error:", err);
      return res.status(500).json({
        message: "Approval Failed"
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Request not found"
      });
    }

    res.json({
      message: "Request Approved Successfully"
    });
  });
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
app.put("/reject/:id", (req, res) => {
  const requestId = req.params.id;

  const sql =
    "UPDATE requests SET status = 'Rejected' WHERE id = ?";

  db.query(sql, [requestId], (err, result) => {
    if (err) {
      console.error("Rejection error:", err);
      return res.status(500).json({
        message: "Rejection Failed"
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Request not found"
      });
    }

    res.json({
      message: "Request Rejected Successfully"
    });
  });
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

// Get requests and donations for one user
app.get("/my-activity", (req, res) => {
  const email = req.query.email;

  if (!email) {
    return res.status(400).json({
      message: "User email is required"
    });
  }

  const sql = `
    SELECT
      'Request' AS activity_type,
      r.id AS record_id,
      e.title AS equipment_title,
      r.status,
      r.request_date AS activity_date
    FROM requests r
    LEFT JOIN equipment e ON r.equipment_id = e.id
    WHERE r.requester_email = ?

    UNION ALL

    SELECT
      'Donation' AS activity_type,
      d.id AS record_id,
      e.title AS equipment_title,
      'Submitted' AS status,
      d.donation_date AS activity_date
    FROM donations d
    LEFT JOIN equipment e ON d.equipment_id = e.id
    WHERE d.donor_email = ?

    ORDER BY activity_date DESC
  `;

  db.query(sql, [email, email], (err, results) => {
    if (err) {
      console.error("Activity error:", err);
      return res.status(500).json({
        message: "Unable to fetch user activity"
      });
    }

    res.json(results);
  });
});

// Submit an equipment request
app.post("/requests", (req, res) => {
  const { equipment_id, requester_name, requester_email } = req.body;

  if (!equipment_id || !requester_name || !requester_email) {
    return res.status(400).json({
      message: "Equipment and requester details are required"
    });
  }

  const sql = `
    INSERT INTO requests
    (equipment_id, requester_name, requester_email, status)
    VALUES (?, ?, ?, 'Pending')
  `;

  db.query(
    sql,
    [equipment_id, requester_name, requester_email],
    (err, result) => {
      if (err) {
        console.error("Request submission error:", err);
        return res.status(500).json({
          message: "Unable to submit request"
        });
      }

      res.status(201).json({
        message: "Request submitted successfully",
        requestId: result.insertId
      });
    }
  );
});
// Start Server
server.listen(5000, () => {
  console.log("MedRelief backend running on port 5000");
  console.log("Gemini Live WebSocket: ws://localhost:5000/gemini-live");
});
