import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import cartRoutes from "./routes/cartRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGODB_URI, { dbName: "shop" })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((e) => {
    console.error("MongoDB connection error:", e.message);
    process.exit(1);
  });

app.get("/", (_req, res) => res.send("API OK"));
app.use("/api/cart", cartRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
