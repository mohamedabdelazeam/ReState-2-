import express from "express";

const router = express.Router();

// Mock users (in production, use database)
let users = [];

// Get user profile
router.get("/:id", (req, res) => {
  try {
    const { id } = req.params;
    const user = users.find((u) => u.id === id);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Don't send password
    const { password, ...userWithoutPassword } = user;

    res.json({
      success: true,
      user: userWithoutPassword,
    });
  } catch (error) {
    console.error("Get user error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Update user profile
router.put("/:id", (req, res) => {
  try {
    const { id } = req.params;
    const { name, picture } = req.body;

    const userIndex = users.findIndex((u) => u.id === id);

    if (userIndex === -1) {
      return res.status(404).json({ error: "User not found" });
    }

    if (name) users[userIndex].name = name;
    if (picture) users[userIndex].picture = picture;

    const { password, ...updatedUser } = users[userIndex];

    res.json({
      success: true,
      user: updatedUser,
    });
  } catch (error) {
    console.error("Update user error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;

