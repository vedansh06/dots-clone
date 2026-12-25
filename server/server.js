import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import "dotenv/config";
import chatRouter from "./routes/chatRoutes.js";
import authRouter from "./routes/authRoutes.js";


const app = express();

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(cookieParser());
app.use(express.json());
app.use("/api/chat",chatRouter);
app.use("/api/auth",authRouter);

app.get("/", (_req, res) => res.send("Server is Live"));

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running at https://localhost:${port}`);
});
