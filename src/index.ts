import express from "express";
import connectDB from "./db/db";
import dotenv from "dotenv";
import TaskRoutes from "./routes/taskRoutes"

const app = express();
dotenv.config();

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use(express.json());
app.use("/api/v1/task", TaskRoutes)

connectDB();

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

