
import express from "express";
import {
    createTask,
    updateTask,
    deleteTask,
    markTaskCompleted,
    markTaskProgress,
    listAllTasks,
    listDoneTasks,
    listPendingTasks,
    listInProgressTasks
} from "../controllers/tasks"


const router = express.Router();

router.post("/", createTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);
router.patch("/:id/mark-as-progress", markTaskProgress);
router.patch("/:id/mark-as-completed", markTaskCompleted);
router.get("/", listAllTasks);
router.get("/done", listDoneTasks);
router.get("/pending", listPendingTasks);
router.get("/in-progress", listInProgressTasks);

export default router;