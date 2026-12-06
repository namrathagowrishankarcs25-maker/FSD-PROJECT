require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./database");
const bcrypt = require("bcrypt");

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
app.post("/register", async (req, res) => {

 const { name, email, password, role, ngoName, ngoCode } = req.body;

 if (!name || !email || !password || !role) {
  return res.status(400).json({
   message: "All fields are required"
  });
 }

 const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

 if (!emailRegex.test(email)) {
  return res.status(400).json({
   message: "Invalid email format"
  });
 }

 if (password.length < 6) {
  return res.status(400).json({
   message: "Password must be at least 6 characters"
  });
 }

 db.query(
  "SELECT * FROM users WHERE email=?",
  [email],
  async (err, users) => {

   if (err) {
    return res.status(500).json({
     message: "Database error"
    });
   }

   if (users.length > 0) {
    return res.status(400).json({
     message: "Email already exists"
    });
   }

   const saveUser = async () => {

    const hashedPassword =
      await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)",
      [name, email, hashedPassword, role],
      (err) => {

       if (err) {
        return res.status(500).json({
         message: "Registration failed"
        });
       }

       res.json({
        message: "User Registered Successfully"
       });
      }
    );
   };

   if (role === "ngo") {

    db.query(
      "SELECT * FROM ngo_codes WHERE ngo_name=? AND secret_code=?",
      [ngoName, ngoCode],
      async (err, ngoResult) => {

       if (err) {
        return res.status(500).json({
         message: "Database error"
        });
       }

       if (ngoResult.length === 0) {
        return res.status(401).json({
         message: "Invalid NGO name or secret code"
        });
       }

       await saveUser();
      }
    );

   } else {

    await saveUser();

   }
  }
 );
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

app.post("/login", async (req, res) => {

 const { email, password } = req.body;

 if (!email || !password) {
  return res.status(400).json({
   message: "Email and password are required"
  });
 }

 db.query(
  "SELECT id,name,email,role FROM users WHERE email=?",
  [email],
  async (err, results) => {

   if (err) {
    return res.status(500).json({
     message: "Database error"
    });
   }

   if (results.length === 0) {
    return res.status(401).json({
     message: "Invalid email or password"
    });
   }

   const user = results[0];

   const validPassword =
     await bcrypt.compare(
       password,
       user.password
     );

   if (!validPassword) {
    return res.status(401).json({
     message: "Invalid email or password"
    });
   }

   res.json({
    message: "Login successful",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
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

  const sql = `
    UPDATE requests
    SET status = 'Approved'
    WHERE id = ?
  `;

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

    // Get the requester's details
    db.query(
      `SELECT requester_email, equipment.title
       FROM requests
       JOIN equipment ON requests.equipment_id = equipment.id
       WHERE requests.id = ?`,
      [requestId],
      (err, results) => {
        if (err) {
          console.error("Request details error:", err);
          return res.status(500).json({
            message: "Request approved, but notification failed"
          });
        }

        const { requester_email, title } = results[0];

        // Create notification
        db.query(
          `INSERT INTO notifications
           (user_email, message, notification_type, related_id)
           VALUES (?, ?, ?, ?)`,
          [
            requester_email,
            `Your request for ${title} has been approved!`,
            "Request Approved",
            requestId
          ],
          (err) => {
            if (err) {
              console.error("Notification error:", err);
              return res.status(500).json({
                message: "Request approved, but notification failed"
              });
            }

            res.json({
              message: "Request approved and notification created"
            });
          }
        );
      }
    );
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

  db.query(
    `UPDATE requests SET status = 'Rejected' WHERE id = ?`,
    [requestId],
    (err, result) => {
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

      db.query(
        `SELECT requester_email, equipment.title
         FROM requests
         JOIN equipment ON requests.equipment_id = equipment.id
         WHERE requests.id = ?`,
        [requestId],
        (err, results) => {
          if (err) {
            console.error("Request details error:", err);
            return res.status(500).json({
              message: "Request rejected, but notification failed"
            });
          }

          const { requester_email, title } = results[0];

          db.query(
            `INSERT INTO notifications
             (user_email, message, notification_type, related_id)
             VALUES (?, ?, ?, ?)`,
            [
              requester_email,
              `Your request for ${title} has been rejected.`,
              "Request Rejected",
              requestId
            ],
            (err) => {
              if (err) {
                console.error("Notification error:", err);
                return res.status(500).json({
                  message: "Request rejected, but notification failed"
                });
              }

              res.json({
                message: "Request rejected and notification created"
              });
            }
          );
        }
      );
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
        return res.status(500).json({ message: "Database error" });
      }

      res.status(201).json({
        message: "Request submitted successfully",
        requestId: result.insertId
      });
    }
  );
});

// ===============================
// NOTIFICATION ROUTES
// ===============================

// Get notifications for one user
app.get("/notifications", (req, res) => {
  const email = req.query.email;

  if (!email) {
    return res.status(400).json({
      message: "User email is required"
    });
  }

  const sql = `
    SELECT *
    FROM notifications
    WHERE user_email = ?
    ORDER BY created_at DESC
  `;

  db.query(sql, [email], (err, results) => {
    if (err) {
      console.error("Notification fetch error:", err);
      return res.status(500).json({
        message: "Unable to fetch notifications"
      });
    }

    res.json(results);
  });
});

// Mark one notification as read
app.put("/notifications/:id/read", (req, res) => {
  const notificationId = req.params.id;

  db.query(
    "UPDATE notifications SET is_read = 1 WHERE id = ?",
    [notificationId],
    (err, result) => {
      if (err) {
        console.error("Notification update error:", err);
        return res.status(500).json({
          message: "Unable to update notification"
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Notification not found"
        });
      }

      res.json({
        message: "Notification marked as read"
      });
    }
  );
});

// Mark all notifications as read for one user
app.put("/notifications/read-all", (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      message: "User email is required"
    });
  }

  db.query(
    "UPDATE notifications SET is_read = 1 WHERE user_email = ?",
    [email],
    (err) => {
      if (err) {
        console.error("Mark all read error:", err);
        return res.status(500).json({
          message: "Unable to update notifications"
        });
      }

      res.json({
        message: "All notifications marked as read"
      });
    }
  );
});

// Start Server
server.listen(5000, () => {
  console.log("MedRelief backend running on port 5000");
  console.log("Gemini Live WebSocket: ws://localhost:5000/gemini-live");
});
