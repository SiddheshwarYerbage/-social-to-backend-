import express from "express";
import userRoute from "./routes/user.routes.js";
import postRoute from "./routes/post.routes.js";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
app.use(cors());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadPath = path.join(__dirname, "uploads");

const port = process.env.PORT || 8000;

app.use(express.json());

connectDB();

app.use("/uploads", express.static(uploadPath));

app.use("/api/v1", userRoute);
app.use("/api/v1", postRoute);

app.listen(port, () => {
  console.log(`server running on ${port}`);
});
