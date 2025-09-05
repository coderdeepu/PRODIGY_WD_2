const express = require("express");
const path = require("path");
const sequelize = require("./config/database");
const User = require("./models/User");
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Authenticate and sync database (create tables if they don't exist)
sequelize
  .authenticate()
  .then(() => {
    console.log("Connected to MySQL database!");
    return sequelize.sync();
  })
  .then(() => {
    console.log("Database synchronized, tables created if needed");
  })
  .catch((err) => {
    console.error("Database connection or sync error:", err);
  });

// Create user
app.post("/users", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all users
app.get("/users", async (req, res) => {
  const users = await User.findAll();
  res.json(users);
});

// Update user by id
app.put("/users/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ message: "User not found" });
    await user.update(req.body);
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete user by id
app.delete("/users/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ message: "User not found" });
    await user.destroy();
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
