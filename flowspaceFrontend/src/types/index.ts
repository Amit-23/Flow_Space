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