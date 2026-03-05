import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.ts";
import cors from "cors";
import morgan from "morgan";
import { corsConfig } from "./config/cors.ts";
import projectRoute from "./routes/projectRoutes.ts";
import authRoutes from "./routes/authRoutes.ts";

dotenv.config();

connectDB();
const app = express();
app.use(cors(corsConfig));

// Logging
app.use(morgan("dev"));

// Leer datos de formulario
app.use(express.json());

//Routes

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoute);

export default app;
