const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const todosRoutes = require("./routes/todos");
const cors = require("cors");

const app = express();
const port = 5000;

// Middleware
app.use(cors()); // ✅ Enable CORS for all origins
app.use(express.json());
app.use(bodyParser.json());

// MongoDB connection
const MONGODB_URI = "mongodb://localhost:27017/todo-db";
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
mongoose.connection.on("connected", () => {
  console.log("✅ Connected to MongoDB");
});
mongoose.connection.on("error", (err) => {
  console.error("❌ MongoDB connection error:", err);
});

// Routes
app.use("/todos", todosRoutes);

// Start server
app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
