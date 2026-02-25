export type TaskStatus = "todo" | "inprogress" | "done";

export interface Task {
  id: number;
  title: string;
  description: string;
  time: string; // Format: "HH:mm"
  duration: number; // In minutes
  createdAt: number; // Timestamp
  status: TaskStatus;
}

// Request/Response DTOs for type safety
export interface CreateTaskRequest {
  title: string;
  description: string;
  time: string;
}

export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  time?: string;
  status?: TaskStatus;
}

export interface TaskResponse extends Task {}
