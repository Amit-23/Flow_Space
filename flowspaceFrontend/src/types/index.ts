export type Workspace = {
  id: number;
  name: string;
  description: string;
  owner_id: number;
  created_at: string;
  updated_at: string;
};

export type Project = {
  id: number;
  name: string;
  description: string;
  workspace_id: number;
  created_at: string;
  updated_at: string;
};



export type TaskStatus = "todo" | "in_progress" | "done";

export type TaskPriority = "low" | "medium" | "high" | "urgent";

export type Task = {
  id: number;
  title: string;
  description: string | null;
  project_id: number;
  assignee_id: number | null;
  status: TaskStatus;
  priority: TaskPriority;
  due_date: string | null;
  created_at: string;
  updated_at: string;
};

export type TaskCreate = {
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  due_date: string | null;
};