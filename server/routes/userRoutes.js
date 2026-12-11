
import express from "express";

const router = express.Router();

// GET ALL USERS
router.get("/", (req, res) => {
  res.status(200).json({
    message: "All users",
    users: []
  });
});

// GET USER BY ID
router.get("/:id", (req, res) => {
  const id = req.params.id;

  res.status(200).json({
    message: "User details",
    userId: id
  });
});

// UPDATE USER
router.put("/:id", (req, res) => {
  const id = req.params.id;
  const { fullName, email } = req.body;

  if (!fullName || !email) {
    return res.status(400).json({
      message: "Please fill in all fields."
    });
  }

  res.status(200).json({
    message: "User updated successfully!",
    user: {
      id,
      fullName,
      email
    }
  });
});

// DELETE USER
router.delete("/:id", (req, res) => {
  const id = req.params.id;

  res.status(200).json({
    message: "User deleted successfully!",
    userId: id
  });
});

export default router;
