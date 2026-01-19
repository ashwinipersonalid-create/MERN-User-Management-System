const express = require("express");
const User = require("../models/User");

const router = express.Router();

// CREATE USER
router.post("/", async (req, res) => {
  try {
    console.log("Incoming:", req.body);

    const user = new User({
      name: req.body.name,
      email: req.body.email,
      age: req.body.age
    });

    const savedUser = await user.save();
    res.status(201).json(savedUser);

  } catch (error) {
    console.error("Save error:", error.message);
    res.status(500).json({ error: error.message });
  }
});

// GET ALL USERS
router.get("/", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// GET SINGLE USER (FOR EDIT PAGE)
router.get("/:id", async (req, res) => {
  const user = await User.findById(req.params.id);
  res.json(user);
});

// UPDATE USER
router.put("/:id", async (req, res) => {
  const updatedUser = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updatedUser);
});

// DELETE USER
router.delete("/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted successfully" });
});

module.exports = router;
