import { X } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";

import { apiFetch } from "../../services/api";

import type {
  Task,
  TaskCreate,
  TaskStatus,
  TaskPriority,
} from "../../types";

type CreateTaskModalProps = {
  projectId: number;
  initialStatus: TaskStatus;
  onClose: () => void;
  onCreated: (task: Task) => void;
};

const CreateTaskModal = ({
  projectId,
  initialStatus,
  onClose,
  onCreated,
}: CreateTaskModalProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] =
    useState<TaskStatus>(initialStatus);

  const [priority, setPriority] =
    useState<TaskPriority>("medium");

  const [dueDate, setDueDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!title.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setError("");

    const payload: TaskCreate = {
      title: title.trim(),
      description: description.trim() || null,
      status,
      priority,
      due_date: dueDate || null,
    };

    try {
      const newTask = await apiFetch<Task>(
        `/projects/${projectId}/tasks`,
        {
          method: "POST",
          body: JSON.stringify(payload),
        }
      );

      onCreated(newTask);
      onClose();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to create task"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-[#DCE4DD] bg-white px-4 py-3 text-sm outline-none focus:border-[#235440]";

  const labelClass =
    "mb-2 block text-sm font-medium text-[#19382D]";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-task-title"
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <h2
            id="create-task-title"
            className="text-xl font-semibold text-[#19382D]"
          >
            Create task
          </h2>

          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            disabled={isSubmitting}
            className="cursor-pointer text-gray-500 hover:text-gray-800 disabled:opacity-50"
          >
            <X size={22} />
          </button>
        </div>

        <p className="mt-2 text-sm text-[#637269]">
          Add a new task to organize your project work.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-5"
        >
          <div>
            <label htmlFor="task-title" className={labelClass}>
              Task title *
            </label>

            <input
              id="task-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Build login page"
              required
              maxLength={255}
              autoFocus
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="task-description" className={labelClass}>
              Description (optional)
            </label>

            <textarea
              id="task-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What needs to be done?"
              rows={4}
              className={`${inputClass} resize-none`}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="task-status" className={labelClass}>
                Status
              </label>

              <select
                id="task-status"
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as TaskStatus)
                }
                className={inputClass}
              >
                <option value="todo">To do</option>
                <option value="in_progress">In progress</option>
                <option value="done">Done</option>
              </select>
            </div>

            <div>
              <label htmlFor="task-priority" className={labelClass}>
                Priority
              </label>

              <select
                id="task-priority"
                value={priority}
                onChange={(e) =>
                  setPriority(e.target.value as TaskPriority)
                }
                className={inputClass}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="task-due-date" className={labelClass}>
              Due date (optional)
            </label>

            <input
              id="task-due-date"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className={inputClass}
            />
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="cursor-pointer rounded-lg border border-[#DCE4DD] px-4 py-2.5 text-sm font-medium text-[#637269] hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!title.trim() || isSubmitting}
              className="cursor-pointer rounded-lg bg-[#235440] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#193E30] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? "Creating..." : "Create task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTaskModal;