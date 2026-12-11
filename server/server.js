import express from "express";
import cors from "cors";
import db from "./config.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/events", eventRoutes);

app.get("/", (req, res) => {
  res.send("Event Management Server is running!");
});

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
