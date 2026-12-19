import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import "dotenv/config";

const app = express();

app.use(cookieParser());
app.use(express.json());

app.get("/" , (_req, res) => res.send("Server is Live"))