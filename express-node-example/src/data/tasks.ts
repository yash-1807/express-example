import { Task, TaskStatus } from "../types/task";

let nextTaskId = 3;

const tasks: Task[] = [
  {
    id: 1,
    title: "Learn TypeScript",
    description: "Complete TypeScript fundamentals course",
    time: "02:00",
    duration: 120,
    createdAt: Date.now() - 3600000,
    status: "todo",
  },
  {
    id: 2,
    title: "Setup Express API",
    description: "Create Express server with routing",
    time: "01:30",
    duration: 90,
    createdAt: Date.now() - 1800000,
    status: "inprogress",
  },
];

export const getTasks = (): Task[] => tasks;

export const getTaskById = (id: number): Task | undefined =>
  tasks.find((item) => item.id === id);

export const createTask = (
  title: string,
  description: string,
  time: string
): Task => {
  const [hours, minutes] = time.split(":").map(Number);
  const durationMinutes = hours * 60 + minutes;

  const newTask: Task = {
    id: nextTaskId++,
    title,
    description,
    time,
    duration: durationMinutes,
    createdAt: Date.now(),
    status: "todo",
  };

  tasks.push(newTask);
  return newTask;
};

export const updateTask = (
  task: Task,
  updates: {
    title?: string;
    description?: string;
    time?: string;
    status?: TaskStatus;
  }
): Task => {
  if (updates.title !== undefined) {
    task.title = updates.title;
  }

  if (updates.description !== undefined) {
    task.description = updates.description;
  }

  if (updates.time !== undefined) {
    const [hours, minutes] = updates.time.split(":").map(Number);
    task.time = updates.time;
    task.duration = hours * 60 + minutes;
  }

  if (updates.status !== undefined) {
    task.status = updates.status;
  }

  return task;
};

export const deleteTaskById = (id: number): Task | undefined => {
  const index = tasks.findIndex((item) => item.id === id);
  if (index === -1) {
    return undefined;
  }

  return tasks.splice(index, 1)[0];
};

export const getTasksByStatus = (status: TaskStatus): Task[] =>
  tasks.filter((task) => task.status === status);
