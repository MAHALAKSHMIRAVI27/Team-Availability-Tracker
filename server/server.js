import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import authRoutes from "./routes/authRoutes.js";


dotenv.config();


// Database connection
connectDB();


const app = express();


// Middleware
app.use(cors());
app.use(express.json());


// Test API

app.get("/test", (req, res) => {
  res.send("Server Working");
});


// User API Routes
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);


// Server Port
const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
console.log("✅ Auth Routes Imported");