import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import morgan from "morgan";
import dotenv from "dotenv";
import authorRoute from "./routes/author.js";
import bookRoute from "./routes/book.js";

const app = express();

dotenv.config(); // load .env

mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log("MongoDB connection error:", err));

//MIDDLEWARE
app.use(express.json({ limit: "50mb" }));
app.use(cors());
app.use(morgan("common"));

//ROUTES
app.use("/author", authorRoute);
app.use("/book", bookRoute);

//START SERVER
app.listen(process.env.PORT || 8000, () => {
  console.log("Server is running...");
});
