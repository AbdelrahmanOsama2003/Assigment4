const path = require("node:path");
const fs = require("node:fs");
const express = require("express");
const port = 3000;
const app = express();
app.use(express.json());
const FilePath = "./user.json";

app.post("/addUser", (req, res, next) => {
  const { name, age, email } = req.body;
  if (!name || !email) {
    return res.status(404).json({ message: "Name and Email are required" });
  }
  const userData = fs.readFileSync(FilePath);
  const data = JSON.parse(userData);
  const emailExist = data.users.find((user) => user.email === email);
  if (emailExist) {
    return res.status(409).json({ message: "Email already exists" });
  }
  const newUser = {
    id: Date.now(),
    name,
    email,
    age,
  };
  data.users.push(newUser);

  fs.writeFileSync(FilePath, JSON.stringify(data, null, 2));
  res.status(201).json({ message: "User added successfully", user: newUser });
});

app.patch("/addUser/:id", (req, res, next) => {
  const userId = Number(req.params.id);
  const { name, age, email } = req.body;
  const userData = fs.readFileSync(FilePath, "utf-8");
  const data = JSON.parse(userData);
  const user = data.users.find((user) => user.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User ID not found" });
  }
  if (name) user.name = name;
  if (age) user.age = age;
  if (email) user.email = email;

  fs.writeFileSync(FilePath, JSON.stringify(data, null, 2));

  res.status(200).json({ message: "User updated successfully", user });
});


app.delete("/addUser/:id", (req, res, next) => {
  const userId = req.params.id ? Number(req.params.id) : Number(req.body.id);

  if (!userId) {
    return res.status(400).json({ message: "User ID is required" });
  }

  const userData = fs.readFileSync(FilePath, "utf-8");
  const data = JSON.parse(userData);
  const userIndex = data.users.findIndex((user) => user.id === userId);
  if (userIndex === -1) {
    return res.status(404).json({ message: "User ID not found" });
  }

  const deletedUser = data.users.splice(userIndex, 1)[0];

  fs.writeFileSync(FilePath, JSON.stringify(data, null, 2));

  res
    .status(200)
    .json({ message: "User deleted successfully", user: deletedUser });
});

app.get("/user/getByName", (req, res, next) => {
  const { name } = req.query;
  if (!name) {
    return res
      .status(400)
      .json({ message: "Name query parameter is required" });
  }
  const userData = fs.readFileSync(FilePath, "utf-8");
  const data = JSON.parse(userData);
  const user = data.users.find(
    (user) => user.name.toLowerCase() === name.toLowerCase()
  );
  if (!user) {
    return res.status(404).json({ message: "User Name not found" });
  }
  res.status(200).json({ user });
});

app.get("/users", (req, res, next) => {
  const userData = fs.readFileSync(FilePath, "utf-8");
  const data = JSON.parse(userData);
  res.status(200).json({ users: data.users });
});

app.get("/users/filter", (req, res, next) => {
  const { minAge } = req.query;
  if (!minAge) {
    return res
      .status(400)
      .json({ message: "minAge query parameter is required" });
  }
  const minAgeNum = Number(minAge);
  if (isNaN(minAgeNum)) {
    return res.status(400).json({ message: "minAge must be a number" });
  }
  const userData = fs.readFileSync(FilePath, "utf-8");
  const data = JSON.parse(userData);
  const filteredUsers = data.users.filter((user) => user.age >= minAgeNum);
  res.status(200).json({ users: filteredUsers });
});

app.get("/user/:id", (req, res, next) => {
  const userId = Number(req.params.id);
  if (isNaN(userId)) {
    return res.status(400).json({ message: "Invalid User ID" });
  }

  const userData = fs.readFileSync(FilePath, "utf-8");
  const data = JSON.parse(userData);
  const user = data.users.find((user) => user.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json({ user });
});























app.listen(port, () => {
    console.log("Server running on port 3000");
});
