const express = require("express");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cors());

const users = [];

// GET - Retrieve all users
app.get("/login", (req, res) => {
  res.status(200).json({ message: "Users retrieved", users });
});

// POST - Register a new user
app.post("/register", (req, res) => {
  const { firstName, lastName, email, username, password } = req.body;

  if (!firstName || !lastName || !email || !username || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const existingUser = users.find((u) => u.username === username || u.email === email);
  if (existingUser) {
    return res.status(409).json({ message: "Username or email already exists" });
  }

  const newUser = { id: users.length + 1, firstName, lastName, email, username, password };
  users.push(newUser);

  res.status(201).json({ message: "Account created successfully! You can now log in.", user: { id: newUser.id, username: newUser.username } });
});

// POST - Login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  const user = users.find((u) => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).json({ message: "Invalid username or password" });
  }

  res.status(200).json({ message: `Welcome back, ${user.firstName}!`, user: { id: user.id, username: user.username, firstName: user.firstName } });
});

// PUT - Update user credentials
app.put("/login/:id", (req, res) => {
  const { id } = req.params;
  const { username, password } = req.body;

  const userIndex = users.findIndex((u) => u.id === parseInt(id));
  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  if (username) users[userIndex].username = username;
  if (password) users[userIndex].password = password;

  res.status(200).json({ message: "User updated successfully", user: users[userIndex] });
});

// DELETE - Remove a user
app.delete("/login/:id", (req, res) => {
  const { id } = req.params;

  const userIndex = users.findIndex((u) => u.id === parseInt(id));
  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  const deleted = users.splice(userIndex, 1);

  res.status(200).json({ message: "User deleted successfully", user: deleted[0] });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
