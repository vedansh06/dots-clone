import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import "dotenv/config";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(cookieParser());
app.use(express.json());

app.get("/", (_req, res) => res.send("Namaste =>Server is Live"));

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running at https://localhost:${port}`);
});
