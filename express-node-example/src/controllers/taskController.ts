import { Request, Response } from "express";
import {
  createTask,
  deleteTaskById,
  getTaskById,
  getTasks,
  getTasksByStatus,
  updateTask,
} from "../data/tasks";
import { Task, TaskStatus } from "../types/task";
import {
  createTaskRequestSchema,
  idParamSchema,
  updateTaskSchema,
  updateTaskStatusSchema,
} from "../schemas/taskSchemas";
import { ZodError } from "zod";

// Helper to format Zod errors
const formatZodError = (error: ZodError): string => {
  return error.errors.map((err) => `${err.path.join(".")}: ${err.message}`).join(", ");
};

export const listTasks = (_req: Request, res: Response): void => {
  try {
    const allTasks = getTasks();
    res.json(allTasks);
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve tasks" });
  }
};

export const getTasksByStatusHandler = (req: Request, res: Response): void => {
  try {
    const status = req.params.status as TaskStatus;

    // Validate status
    if (!["todo", "inprogress", "done"].includes(status)) {
      res.status(400).json({
        message: 'Status must be "todo", "inprogress", or "done"',
      });
      return;
    }

    const statusTasks = getTasksByStatus(status);
    res.json(statusTasks);
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve tasks by status" });
  }
};

export const getSingleTask = (req: Request, res: Response): void => {
  try {
    // Validate ID parameter with Zod
    const parseResult = idParamSchema.safeParse(req.params);

    if (!parseResult.success) {
      res.status(400).json({
        message: "Invalid task ID",
        errors: formatZodError(parseResult.error),
      });
      return;
    }

    const { id } = parseResult.data;
    const task = getTaskById(id);

    if (!task) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve task" });
  }
};

export const createSingleTask = (req: Request, res: Response): void => {
  try {
    // Validate request body with Zod
    const parseResult = createTaskRequestSchema.safeParse(req.body);

    if (!parseResult.success) {
      res.status(400).json({
        message: "Validation failed",
        errors: formatZodError(parseResult.error),
      });
      return;
    }

    const { title, description, time } = parseResult.data;
    const task = createTask(title, description, time);
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: "Failed to create task" });
  }
};

export const updateSingleTask = (req: Request, res: Response): void => {
  try {
    // Validate ID parameter
    const idParseResult = idParamSchema.safeParse(req.params);

    if (!idParseResult.success) {
      res.status(400).json({
        message: "Invalid task ID",
        errors: formatZodError(idParseResult.error),
      });
      return;
    }

    const { id } = idParseResult.data;
    const task = getTaskById(id);

    if (!task) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    // Validate update body with Zod
    const updateParseResult = updateTaskSchema.safeParse(req.body);

    if (!updateParseResult.success) {
      res.status(400).json({
        message: "Validation failed",
        errors: formatZodError(updateParseResult.error),
      });
      return;
    }

    const updates = updateParseResult.data;
    const updatedTask = updateTask(task, updates);
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: "Failed to update task" });
  }
};

export const updateTaskStatus = (req: Request, res: Response): void => {
  try {
    // Validate ID parameter
    const idParseResult = idParamSchema.safeParse(req.params);

    if (!idParseResult.success) {
      res.status(400).json({
        message: "Invalid task ID",
        errors: formatZodError(idParseResult.error),
      });
      return;
    }

    const { id } = idParseResult.data;
    const task = getTaskById(id);

    if (!task) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    // Validate status update with Zod
    const statusParseResult = updateTaskStatusSchema.safeParse(req.body);

    if (!statusParseResult.success) {
      res.status(400).json({
        message: "Validation failed",
        errors: formatZodError(statusParseResult.error),
      });
      return;
    }

    const { status } = statusParseResult.data;
    const updatedTask = updateTask(task, { status });
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: "Failed to update task status" });
  }
};

export const deleteSingleTask = (req: Request, res: Response): void => {
  try {
    // Validate ID parameter
    const parseResult = idParamSchema.safeParse(req.params);

    if (!parseResult.success) {
      res.status(400).json({
        message: "Invalid task ID",
        errors: formatZodError(parseResult.error),
      });
      return;
    }

    const { id } = parseResult.data;
    const deleted = deleteTaskById(id);

    if (!deleted) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    res.json(deleted);
  } catch (error) {
    res.status(500).json({ message: "Failed to delete task" });
  }
};
