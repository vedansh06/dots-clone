import { Bot } from "../models/Bot.js";
import { Task } from "../models/Task.js";
import { FileRecord } from "../models/FileRecord.js";

// recent activity for dashboard
export async function getDashboardStats(req, res) {
  const userId = req.user.id;

  const [totalBots, recentBots, statusCounts, activeBots, recentTasks] =
    await Promise.all([Bot.countDocuments({ userId })]);
  const bot = Bot.find({ userId });
  const task = Task.find({ userId });

  if (bot == null) {
    return res.status(404).json({ message: "Bot not assigned" });
  }

  if (task == null) {
    return res.status(404).json({ message: "Task not assigned" });
  }
}

// list tasks for current user
export async function listTasks(req, res) {
  const filter = { userId: req.userId };

  const status = req.query;

  if (status && status !== "all") {
    filter.status = status === "running";
  }
}

// delete a task
export async function deleteTasks(req, res) {
  const task = await Task.findOne({ userId: req.userId });

  if (task == null) {
    return res.status(404).json({ error: "Task not found" });
  }

  if (task.status == "running") cancelRunningTask(req.userId);

  res.json({ message: "Task deleted" });

  res.json({ ok: true });
}
