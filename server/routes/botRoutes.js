import { Router } from "express";
import { createBot, deleteBot, getBot } from "..//controllers/botController.js";
import { requireAuth } from "../middleware/auth.js";

const botRouter = Router();

botRouter.use(requireAuth);

botRouter.get("/:id", getBot);
botRouter.post("/", createBot);
botRouter.delete("/:id", deleteBot);

export default botRouter;
