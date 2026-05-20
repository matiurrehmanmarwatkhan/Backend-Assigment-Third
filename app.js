import express from "express";
import { config } from "dotenv";
import connectDB from "./config/db_connection.js";
import userRoutes from "./routes/user.js";

config();

connectDB();
const app = express();
app.use(express.json());

// routes
app.use("/api", userRoutes);

app.get("/", (req, res) => {
  res.send("Server Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});
