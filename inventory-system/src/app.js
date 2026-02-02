import express from "express";
import cors from "cors";
import rateLimiter from "./middleware/rateLimiter.js";
import errorHandler from "./middleware/errorHandler.js";
import bookRoutes from "./routes/bookRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(rateLimiter);

app.use("/api", authRoutes);
app.use("/api", bookRoutes);
app.use(errorHandler);

export default app;
