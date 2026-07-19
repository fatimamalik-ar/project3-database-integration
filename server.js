const express = require("express");
const taskRoutes = require("./routes/taskRoutes");
const connectDB = require('./config/db');

const app = express();
app.use(express.json());
connectDB();

app.get("/", (req, res) => {
  res.status(200).json({ message: "Task Manager API is running" });
});

app.use("/api/tasks", taskRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.originalUrl} not found` });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Something went wrong on the server" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});