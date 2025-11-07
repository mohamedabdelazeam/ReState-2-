import bcrypt from "bcryptjs";
import express from "express";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import User from "../models/User.js";

const router = express.Router();

// Mock users database (in production, use MongoDB)
let users = [];

// Check if MongoDB is connected
const isMongoConnected = () => mongoose.connection.readyState === 1;

// Secret key for JWT (from environment variable)
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-this";
const TOKEN_EXPIRY = "7d";

// Helper function to generate JWT token
const generateToken = (userId) => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });
};

// Input validation helper
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePassword = (password) => {
  return password && password.length >= 8;
};

// Google Sign-In (simulated)
router.post("/google", async (req, res) => {
  try {
    const { email, name, picture } = req.body;

    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    // Check if user exists
    let user = users.find((u) => u.email === email);

    if (!user) {
      // Create new user
      user = {
        id: Date.now().toString(),
        email,
        name: name || email.split("@")[0],
        picture: picture || null,
        provider: "google",
        createdAt: new Date().toISOString(),
      };
      users.push(user);
    }

    // Generate token
    const token = generateToken(user.id);

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        picture: user.picture,
      },
    });
  } catch (error) {
    console.error("Google sign-in error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Sign Up
router.post("/signup", async (req, res) => {
  try {
    const { email, password, name } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ 
        success: false,
        error: "Email and password are required" 
      });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({ 
        success: false,
        error: "Invalid email format" 
      });
    }

    if (!validatePassword(password)) {
      return res.status(400).json({ 
        success: false,
        error: "Password must be at least 8 characters long" 
      });
    }

    // Check if user already exists
    const existingUser = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
      return res.status(400).json({ 
        success: false,
        error: "User with this email already exists" 
      });
    }

    // Hash password with 12 rounds for better security
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create new user
    const user = {
      id: Date.now().toString(),
      email: email.toLowerCase(),
      name: name || email.split("@")[0],
      password: hashedPassword,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    users.push(user);

    // Generate token
    const token = generateToken(user.id);

    // Log success (remove in production)
    console.log(`✅ New user registered: ${user.email}`);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error("Sign up error:", error);
    res.status(500).json({ 
      success: false,
      error: "Internal server error" 
    });
  }
});

// Sign In
router.post("/signin", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ 
        success: false,
        error: "Email and password are required" 
      });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({ 
        success: false,
        error: "Invalid email format" 
      });
    }

    if (isMongoConnected()) {
      // Use MongoDB
      const user = await User.findOne({ email: email.toLowerCase() });
      if (!user || !user.password) {
        return res.status(401).json({ 
          success: false,
          error: "Invalid email or password" 
        });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ 
          success: false,
          error: "Invalid email or password" 
        });
      }

      const token = generateToken(user._id.toString());

      console.log(`✅ User signed in (MongoDB): ${user.email}`);

      return res.json({
        success: true,
        message: "Sign in successful",
        token,
        user: {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
        },
      });
    }

    // Fallback to in-memory
    // Find user (case-insensitive email)
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      return res.status(401).json({ 
        success: false,
        error: "Invalid email or password" 
      });
    }

    // Check password
    if (!user.password) {
      return res.status(401).json({ 
        success: false,
        error: "Invalid email or password" 
      });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ 
        success: false,
        error: "Invalid email or password" 
      });
    }

    // Generate token
    const token = generateToken(user.id);

    // Log success (remove in production)
    console.log(`✅ User signed in: ${user.email}`);

    res.json({
      success: true,
      message: "Sign in successful",
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    });
  } catch (error) {
    console.error("Sign in error:", error);
    res.status(500).json({ 
      success: false,
      error: "Internal server error" 
    });
  }
});

// Verify Token
router.get("/verify", (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ 
        success: false,
        error: "No token provided" 
      });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    const user = users.find((u) => u.id === decoded.userId);

    if (!user) {
      return res.status(401).json({ 
        success: false,
        error: "User not found" 
      });
    }

    res.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        picture: user.picture,
      },
    });
  } catch (error) {
    console.error("Token verification error:", error.message);
    res.status(401).json({ 
      success: false,
      error: "Invalid or expired token" 
    });
  }
});

// Get all users (for testing only - remove in production)
router.get("/users", (req, res) => {
  const sanitizedUsers = users.map(u => ({
    id: u.id,
    email: u.email,
    name: u.name,
    createdAt: u.createdAt,
  }));
  res.json({
    success: true,
    count: sanitizedUsers.length,
    users: sanitizedUsers,
  });
});

export default router;

