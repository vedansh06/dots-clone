import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import {
  getDashboardStats,
  listTasks,
  deleteTasks,
} from "../controllers/taskController.js";

const taskRouter = Router();

taskRouter.use(requireAuth);

taskRouter.get("/dashboard", getDashboardStats);
taskRouter.get("/", listTasks);
taskRouter.delete("/:id", deleteTasks);

export default taskRouter;
