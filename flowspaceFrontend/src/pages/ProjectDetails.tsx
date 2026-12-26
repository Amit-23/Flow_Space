import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import DashboardLayout from "../components/layout/DashboardLayout";
import ProjectHeader from "../components/projects/ProjectHeader";
import ProjectStats from "../components/projects/ProjectStats";
import TaskBoard from "../components/tasks/TaskBoard";
import CreateTaskModal from "../components/tasks/CreateTaskModal";

import { apiFetch } from "../services/api";

import type {
  Workspace,
  Project,
  Task,
  TaskStatus,
} from "../types";

const ProjectDetails = () => {
  const { workspaceId, projectId } = useParams<{
    workspaceId: string;
    projectId: string;
  }>();

  const [workspace, setWorkspace] =
    useState<Workspace | null>(null);

  const [project, setProject] =
    useState<Project | null>(null);

  const [tasks, setTasks] = useState<Task[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [initialStatus, setInitialStatus] =
    useState<TaskStatus>("todo");

  const [updatingTaskIds, setUpdatingTaskIds] =
    useState<number[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchProjectData = async () => {
      if (!workspaceId || !projectId) {
        setError("Invalid project URL");
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError("");
      setActionError("");
      setIsModalOpen(false);
      setWorkspace(null);
      setProject(null);
      setTasks([]);

      try {
        const [workspaceData, projectData, tasksData] =
          await Promise.all([
            apiFetch<Workspace>(
              `/workspace/${workspaceId}`,
              { signal: controller.signal }
            ),

            apiFetch<Project>(
              `/workspace/${workspaceId}/projects/${projectId}`,
              { signal: controller.signal }
            ),

            apiFetch<Task[]>(
              `/projects/${projectId}/tasks`,
              { signal: controller.signal }
            ),
          ]);

        if (controller.signal.aborted) return;

        setWorkspace(workspaceData);
        setProject(projectData);
        setTasks(tasksData);
      } catch (error) {
        if (controller.signal.aborted) return;

        setError(
          error instanceof Error
            ? error.message
            : "Failed to load project"
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchProjectData();

    return () => controller.abort();
  }, [workspaceId, projectId]);

  const handleOpenModal = (status: TaskStatus) => {
    setInitialStatus(status);
    setIsModalOpen(true);
  };

  const handleTaskCreated = (newTask: Task) => {
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleStatusChange = async (
    taskId: number,
    status: TaskStatus
  ) => {
    if (!projectId || updatingTaskIds.includes(taskId)) {
      return;
    }

    setActionError("");

    setUpdatingTaskIds((prev) => [...prev, taskId]);

    try {
      const updatedTask = await apiFetch<Task>(
        `/projects/${projectId}/tasks/${taskId}/status`,
        {
          method: "PATCH",
          body: JSON.stringify({ status }),
        }
      );

      setTasks((prev) =>
        prev.map((task) =>
          task.id === updatedTask.id ? updatedTask : task
        )
      );
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : "Failed to update task status"
      );
    } finally {
      setUpdatingTaskIds((prev) =>
        prev.filter((id) => id !== taskId)
      );
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAF8]">
        <div className="text-center">
          <div className="mx-auto size-8 animate-spin rounded-full border-4 border-[#DCE4DD] border-t-[#235440]" />

          <p className="mt-4 text-sm text-[#637269]">
            Loading project...
          </p>
        </div>
      </div>
    );
  }

  if (error || !workspace || !project) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAF8]">
        <p className="text-sm text-red-600">
          {error || "Project not found"}
        </p>
      </div>
    );
  }

  return (
    <DashboardLayout workspace={workspace}>
      <div className="space-y-8">
        <ProjectHeader project={project} />

        <ProjectStats tasks={tasks} />

        {actionError && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
          >
            {actionError}
          </p>
        )}

        <TaskBoard
          tasks={tasks}
          onAddTask={handleOpenModal}
          onStatusChange={handleStatusChange}
          updatingTaskIds={updatingTaskIds}
        />
      </div>

      {isModalOpen && (
        <CreateTaskModal
          projectId={project.id}
          initialStatus={initialStatus}
          onClose={() => setIsModalOpen(false)}
          onCreated={handleTaskCreated}
        />
      )}
    </DashboardLayout>
  );
};

export default ProjectDetails;