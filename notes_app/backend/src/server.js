import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";

// 1. Load environment configurations immediately
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// 2. Connect to the Database
connectDB();

// 3. Middlewares
app.use(express.json());

// 4. Routes
app.use("/api/notes", notesRoutes);

// 5. Start Server
app.listen(PORT, () => {
    // Fixed the string interpolation using backticks (`) and ${}
    console.log(`Server started on port: ${PORT}`);
});