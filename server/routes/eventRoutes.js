
import express from "express";

const router = express.Router();

// GET ALL EVENTS
router.get("/", (req, res) => {
  res.status(200).json({
    message: "All events",
    events: []
  });
});

// GET EVENT BY ID
router.get("/:id", (req, res) => {
  const id = req.params.id;

  res.status(200).json({
    message: "Event details",
    eventId: id
  });
});

// ADD EVENT
router.post("/", (req, res) => {
  const { title, date, location, description } = req.body;

  if (!title || !date || !location) {
    return res.status(400).json({
      message: "Please fill in all required fields."
    });
  }

  res.status(201).json({
    message: "Event created successfully!",
    event: {
      title,
      date,
      location,
      description
    }
  });
});

// UPDATE EVENT
router.put("/:id", (req, res) => {
  const id = req.params.id;
  const { title, date, location, description } = req.body;

  if (!title || !date || !location) {
    return res.status(400).json({
      message: "Please fill in all required fields."
    });
  }

  res.status(200).json({
    message: "Event updated successfully!",
    event: {
      id,
      title,
      date,
      location,
      description
    }
  });
});

// DELETE EVENT
router.delete("/:id", (req, res) => {
  const id = req.params.id;

  res.status(200).json({
    message: "Event deleted successfully!",
    eventId: id
  });
});

export default router;
