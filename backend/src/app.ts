import express from "express";
import uploadRouter from "./routes/upload";
import cors from "cors";

const app = express();

// Middleware
app.use(
    cors({
      origin: ["https://thymoshealth.com"],
      methods: ["GET", "POST"],
      allowedHeaders: ["Content-Type"],
    })
);
// Routes
app.use("/api/upload", uploadRouter);

export default app;
