import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import quizRoutes from './routes/quizRoutes.js';

dotenv.config(); // ✅ Load environment variables first

const app = express(); // ✅ Define the app early

app.use(cors());
app.use(express.json()); // ✅ Middleware to parse JSON

app.use("/api/quizzes", quizRoutes); // ✅ Register routes AFTER app is defined

// Example test route
app.get("/", (req, res) => {
  res.send("Backend running!");
});

// Connect to MongoDB
mongoose.connect(process.env.DB_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch((err) => console.error("❌ MongoDB connection error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
