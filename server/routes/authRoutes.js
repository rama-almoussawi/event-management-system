
import express from "express";

const router = express.Router();

// SIGN UP
router.post("/signup", (req, res) => {
  const { fullName, email, password } = req.body;

  if (!fullName || !email || !password) {
    return res.status(400).json({
      message: "Please fill in all fields."
    });
  }

  res.status(200).json({
    message: "Sign Up data received successfully!",
    user: {
      fullName,
      email
    }
  });
});

// LOGIN
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Please fill in all fields."
    });
  }

  res.status(200).json({
    message: "Login data received successfully!",
    email
  });
});

export default router;
